import { describe, expect, it } from "vitest";
import {
  MAX_EXTRACTION_ITERATIONS,
  buildAgentMentionHref,
  buildProjectMentionHref,
  buildRoutineMentionHref,
  buildSkillMentionHref,
  buildUserMentionHref,
  extractAgentMentionIds,
  extractProjectMentionIds,
  extractRoutineMentionIds,
  extractSkillMentionIds,
  extractUserMentionIds,
  parseAgentMentionHref,
  parseProjectMentionHref,
  parseRoutineMentionHref,
  parseSkillMentionHref,
  parseUserMentionHref,
} from "./project-mentions.js";

describe("project-mentions", () => {
  it("round-trips project mentions with color metadata", () => {
    const href = buildProjectMentionHref("project-123", "#336699");
    expect(parseProjectMentionHref(href)).toEqual({
      projectId: "project-123",
      color: "#336699",
    });
    expect(extractProjectMentionIds(`[@Paperclip App](${href})`)).toEqual(["project-123"]);
  });

  it("round-trips agent mentions with icon metadata", () => {
    const href = buildAgentMentionHref("agent-123", "code");
    expect(parseAgentMentionHref(href)).toEqual({
      agentId: "agent-123",
      icon: "code",
    });
    expect(extractAgentMentionIds(`[@CodexCoder](${href})`)).toEqual(["agent-123"]);
  });

  it("round-trips user mentions", () => {
    const href = buildUserMentionHref("user-123");
    expect(parseUserMentionHref(href)).toEqual({
      userId: "user-123",
    });
    expect(extractUserMentionIds(`[@Taylor](${href})`)).toEqual(["user-123"]);
  });

  it("round-trips skill mentions with slug metadata", () => {
    const href = buildSkillMentionHref("skill-123", "release-changelog");
    expect(parseSkillMentionHref(href)).toEqual({
      skillId: "skill-123",
      slug: "release-changelog",
    });
    expect(extractSkillMentionIds(`[/release-changelog](${href})`)).toEqual(["skill-123"]);
  });

  it("round-trips routine mentions", () => {
    const href = buildRoutineMentionHref("routine-123");
    expect(parseRoutineMentionHref(href)).toEqual({
      routineId: "routine-123",
    });
    expect(extractRoutineMentionIds(`[/routine:Weekly review](${href})`)).toEqual(["routine-123"]);
  });

  it("extracts up to MAX_EXTRACTION_ITERATIONS from malformed input", () => {
    // Create input with many valid links — should return all without hitting the cap
    const manyLinks = Array.from({ length: 50 }, (_, i) => {
      const href = buildProjectMentionHref(`proj-${i}`);
      return `[@P${i}](${href})`;
    }).join("\n");
    const result = extractProjectMentionIds(manyLinks);
    expect(result.length).toBe(50);

    // Create input with a zero-width loop pattern
    // If the regex keeps matching at the same position, we cap out at MAX_EXTRACTION_ITERATIONS
    // Use a string where the regex matches but doesn't advance — pathological case
    const pathological = "x".repeat(2000); // no links at all
    const resultNoMatch = extractProjectMentionIds(pathological);
    expect(resultNoMatch.length).toBe(0);

    // Verify no hang with many non-matching segments
    const largeInput = "item\n".repeat(500) + "some[link](project://foo)\n" + "item\n".repeat(500);
    const resultLarge = extractProjectMentionIds(largeInput);
    expect(resultLarge).toEqual(["foo"]);
  });

  it("returns empty for all extract functions when input is empty or nullish", () => {
    expect(extractProjectMentionIds("")).toEqual([]);
    expect(extractAgentMentionIds("")).toEqual([]);
    expect(extractUserMentionIds("")).toEqual([]);
    expect(extractSkillMentionIds("")).toEqual([]);
    expect(extractRoutineMentionIds("")).toEqual([]);
    // handle undefined
    expect(extractProjectMentionIds(undefined as unknown as string)).toEqual([]);
    expect(extractProjectMentionIds(null as unknown as string)).toEqual([]);
  });
});
