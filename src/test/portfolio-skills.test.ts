import { describe, expect, it } from "vitest";

import { SKILL_GROUPS } from "@/data/portfolio";

describe("Programming languages skill group", () => {
  it("lists exactly the languages the user specified", () => {
    const languages = SKILL_GROUPS.find((group) => group.id === "languages");

    expect(languages?.items).toEqual(["Java", "C", "C++", "XML", "DSA"]);
  });
});
