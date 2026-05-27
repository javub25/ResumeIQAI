import { applyExperienceStoreMock, juniorExperienceProfileMock} from "@/app/features/Experience/presentation/__tests__/test.mocks";
import { renderExperienceItem, assertExperienceCardAriaChecked} from "@/app/features/Experience/presentation/__tests__/test.utils";
import { createActionMocks} from "@/app/shared/__tests__/actions.mocks";
import { assertMockCalledTimes, clickUserInterfaceElement} from "@/app/shared/__tests__/userInterface.utils"

jest.mock("@/app/features/Experience/presentation/hooks/useExperienceStore");

jest.mock("next/image", () => ({
  __esModule: true,
  default: ({ src, alt }: { src: string; alt: string }) => <img src={src} alt={alt} />,
}));

describe("ExperienceItem — clicking the card triggers experience selection", () => {
  test("calls setExperience with the profile id when the card is clicked", async () => 
  {
    const { onSetExperienceMock } = createActionMocks();

    applyExperienceStoreMock("", null, { setExperience: onSetExperienceMock });
    renderExperienceItem();

    await clickUserInterfaceElement(/junior/i, 'radio');

    assertMockCalledTimes(onSetExperienceMock, 1);

    expect(onSetExperienceMock).toHaveBeenCalledWith(juniorExperienceProfileMock.id);
  });

  test("resets the analysis result when the card is clicked", async () =>
  {
    const {onSetExperienceMock, onResetAnalysisMock } = createActionMocks();

    applyExperienceStoreMock("", null, { setExperience: onSetExperienceMock });
    renderExperienceItem(onResetAnalysisMock);

    await clickUserInterfaceElement(/junior/i, 'radio');

    assertMockCalledTimes(onResetAnalysisMock, 1);
  });
});

describe("ExperienceItem — aria-checked reflects whether the card is the active selection", () => {
  test("marks the junior card as checked when its id matches the active experience", () => {
    applyExperienceStoreMock("", juniorExperienceProfileMock.id);
    renderExperienceItem();

    assertExperienceCardAriaChecked(/junior/i, true);
  });

  test("marks the junior card as unchecked when a senior experience is active", () => {
    applyExperienceStoreMock("", "senior");
    renderExperienceItem();

    assertExperienceCardAriaChecked(/junior/i, false);
  });

  test("marks the junior card as unchecked when no experience has been selected yet", () => {
    applyExperienceStoreMock("", null);
    renderExperienceItem();

    assertExperienceCardAriaChecked(/junior/i, false);
  });
});
