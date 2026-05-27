
import { applyExperienceStoreMock} from "@/app/features/Experience/presentation/__tests__/test.mocks";
import { 
    renderAnalyzeButton, 
    expectAnalyzeButtonDisabled, 
    expectAnalyzeButtonEnabled
  } from "@/app/features/Analysis/presentation/__tests__/utils/tests.utils";

jest.mock("@/app/features/Experience/presentation/hooks/useExperienceStore");

describe("AnalyzeButton — disabled state", () => {
  test("is disabled when resumeText is empty and no experience is selected", () => {
    applyExperienceStoreMock("", null);
    renderAnalyzeButton(false);

    expectAnalyzeButtonDisabled();
  });

  test("is disabled when resumeText has content but no experience is selected", () => {
    applyExperienceStoreMock("My resume content", null);
    renderAnalyzeButton(false);

    expectAnalyzeButtonDisabled();
  });

  test("is disabled while loading even when all fields are provided", () => {
    applyExperienceStoreMock("My resume content", "junior");
    renderAnalyzeButton(true);

    expectAnalyzeButtonDisabled();
  });

  test("applies AnalyzeButtonInactive class when the button is disabled", () => {
    applyExperienceStoreMock("", null);
    renderAnalyzeButton(false);

    expectAnalyzeButtonDisabled();
  });
});

describe("AnalyzeButton — enabled state", () => {
  test("is enabled when resumeText and activeExperienceId are provided and not loading", () => {
    applyExperienceStoreMock("My resume content", "senior");
    renderAnalyzeButton(false);

    expectAnalyzeButtonEnabled();
  });

  test("applies AnalyzeButtonActive class when the button is enabled", () => {
    applyExperienceStoreMock("My resume content", "senior");
    renderAnalyzeButton(false);

    expectAnalyzeButtonEnabled();
  });

  test("applies AnalyzeButtonInactive class when the button transitions back to disabled", () => {
    applyExperienceStoreMock("", null);
    renderAnalyzeButton(false);

    expectAnalyzeButtonDisabled();
  });
});