import { getElementByRole, renderComponent} from "@/app/shared/__tests__/userInterface.utils"
import { ExperienceItem } from "@/app/features/Experience/presentation/components/ExperienceItem";
import { juniorExperienceProfileMock} from "@/app/features/Experience/presentation/__tests__/test.mocks";

export const renderExperienceItem = (resetMock = jest.fn()) => 
{
  renderComponent(
      <ExperienceItem 
          profile={juniorExperienceProfileMock} 
          resetAnalysis={resetMock} 
      />
  );
}

export const assertExperienceCardAriaChecked = (label: RegExp, isChecked: boolean) => 
{
  const cardElement = getElementByRole('radio', label);

  const isCheckedToString = String(isChecked);

  expect(cardElement).toHaveAttribute("aria-checked", isCheckedToString);
}
