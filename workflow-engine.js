(function (root) {
  "use strict";

  const CATEGORIES = [
    { name: "Learning", test: /learn|study|understand|practice|course|skill/ },
    { name: "Planning", test: /trip|travel|event|schedule|organis|plan|routine/ },
    { name: "Business", test: /business|customer|market|sell|revenue|startup|client/ },
    { name: "Creation", test: /write|design|create|build|make|content|prototype/ },
    { name: "Research & problem-solving", test: /research|compare|decision|analyse|analyze|investigate/ }
  ];

  const ROLE_BY_CATEGORY = {
    Learning: ["Learning Guide", "Research Specialist", "Practice Coach"],
    Planning: ["Planning Coordinator", "Research Specialist", "Review Partner"],
    Business: ["Business Analyst", "Customer Researcher", "Operations Planner"],
    Creation: ["Creative Partner", "Research Specialist", "Quality Reviewer"],
    "Research & problem-solving": ["Research Specialist", "Analysis Partner", "Decision Reviewer"]
  };

  function createPlan(objective) {
    if (typeof objective !== "string" || !objective.trim()) {
      throw new TypeError("An objective is required.");
    }
    const goal = objective.trim().slice(0, 240);
    const category = CATEGORIES.find(item => item.test.test(goal.toLowerCase()))?.name
      || "Research & problem-solving";
    const roles = ROLE_BY_CATEGORY[category];
    const descriptions = [
      "Clarify the desired outcome, context, constraints, and success criteria.",
      "Break the objective into focused work and identify useful evidence or resources.",
      "Review the result against the goal and prepare clear next steps."
    ];
    const titles = ["Understand the goal", "Prepare the work", "Deliver and review"];
    const steps = titles.map((title, index) => ({
      id: "step-" + (index + 1),
      title,
      owner: roles[index],
      description: descriptions[index],
      status: "queued",
      depends_on: index === 0 ? [] : ["step-" + index],
      approval_required: index === 0,
      risk_level: index === 2 ? "medium" : "low"
    }));
    return {
      schema_version: 1,
      id: "plan-" + Date.now().toString(36),
      goal,
      category,
      outcome: "A reviewed, practical result for: " + goal,
      status: "draft",
      created_at: new Date().toISOString(),
      steps
    };
  }

  function validatePlan(plan) {
    if (!plan || plan.schema_version !== 1 || typeof plan.goal !== "string" ||
        !Array.isArray(plan.steps) || !plan.steps.length) {
      return { valid: false, errors: ["Plan structure is invalid."] };
    }
    const ids = new Set();
    const errors = [];
    for (const step of plan.steps) {
      if (!step.id || ids.has(step.id)) errors.push("Step IDs must be present and unique.");
      ids.add(step.id);
      if (!step.title || !step.owner || !Array.isArray(step.depends_on)) {
        errors.push("Each step needs a title, owner, and dependency list.");
      }
      if (!["queued", "in_progress", "blocked", "completed", "cancelled"].includes(step.status)) {
        errors.push("A step has an unsupported status.");
      }
    }
    for (const step of plan.steps) {
      for (const dependency of step.depends_on || []) {
        if (!ids.has(dependency) || dependency === step.id) errors.push("A step has an invalid dependency.");
      }
    }
    return { valid: errors.length === 0, errors };
  }

  function transitionStep(plan, stepId, nextStatus) {
    const result = validatePlan(plan);
    if (!result.valid) throw new Error(result.errors.join(" "));
    const allowed = {
      queued: ["in_progress", "cancelled"],
      in_progress: ["completed", "blocked", "cancelled"],
      blocked: ["queued", "cancelled"],
      completed: [],
      cancelled: []
    };
    const step = plan.steps.find(item => item.id === stepId);
    if (!step) throw new Error("Step not found.");
    if (!allowed[step.status].includes(nextStatus)) {
      throw new Error("That task status transition is not allowed.");
    }
    if (nextStatus === "in_progress" || nextStatus === "completed") {
      const incomplete = step.depends_on.filter(id =>
        plan.steps.find(item => item.id === id)?.status !== "completed"
      );
      if (incomplete.length) throw new Error("Complete prerequisite tasks first.");
    }
    step.status = nextStatus;
    return plan;
  }

  function safeLoad(storage, key) {
    try {
      const raw = storage.getItem(key);
      if (!raw) return null;
      const value = JSON.parse(raw);
      if (!value || value.version !== 1 || !Array.isArray(value.tasks) ||
          !Array.isArray(value.agents) || !Array.isArray(value.approvals)) return null;
      return value;
    } catch (_) {
      return null;
    }
  }

  function safeSave(storage, key, value) {
    try {
      storage.setItem(key, JSON.stringify({ ...value, version: 1 }));
      return true;
    } catch (_) {
      return false;
    }
  }

  const api = { createPlan, validatePlan, transitionStep, safeLoad, safeSave };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (root) root.AGENTICSWorkflow = api;
  return api;
})(typeof window !== "undefined" ? window : globalThis);
