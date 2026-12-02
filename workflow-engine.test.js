"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const Workflow = require("./workflow-engine.js");

test("creates a structured plan for a broad goal", () => {
  const plan = Workflow.createPlan("Help me learn Python");
  assert.equal(plan.category, "Learning");
  assert.equal(Workflow.validatePlan(plan).valid, true);
  assert.equal(plan.steps.length, 3);
  assert.deepEqual(plan.steps[1].depends_on, ["step-1"]);
});

test("rejects an empty objective", () => {
  assert.throws(() => Workflow.createPlan("  "), /objective is required/i);
});

test("prevents starting work before prerequisites complete", () => {
  const plan = Workflow.createPlan("Research a decision");
  assert.throws(() => Workflow.transitionStep(plan, "step-2", "in_progress"), /prerequisite/i);
});

test("allows a valid dependency-ordered workflow", () => {
  const plan = Workflow.createPlan("Create a project");
  Workflow.transitionStep(plan, "step-1", "in_progress");
  Workflow.transitionStep(plan, "step-1", "completed");
  Workflow.transitionStep(plan, "step-2", "in_progress");
  assert.equal(plan.steps[1].status, "in_progress");
});

test("rejects invalid status transitions", () => {
  const plan = Workflow.createPlan("Organise my week");
  assert.throws(() => Workflow.transitionStep(plan, "step-1", "completed"), /not allowed/i);
});

test("safely ignores corrupt or unsupported saved state", () => {
  const storage = { getItem: () => "{bad json" };
  assert.equal(Workflow.safeLoad(storage, "agentics"), null);
});
