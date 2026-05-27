import { AnalyzeButton } from "@/app/features/Analysis/presentation/components/AnalyzeButton";
import { createActionMocks} from "@/app/shared/__tests__/actions.mocks";
import { getElementByRole, renderComponent, expectElementWithClasses } from "@/app/shared/__tests__/userInterface.utils";

export const renderAnalyzeButton = (loading: boolean) =>  
{
  const { onClickMock } = createActionMocks();

  renderComponent(<AnalyzeButton onClick={onClickMock} loading={loading} />);
}
export const expectAnalyzeButtonEnabled = () => 
{
  const button = getElementByRole('button', /analyze resume/i);

  expect(button).toBeEnabled();

  expectElementWithClasses(button, "AnalyzeButtonActive", "AnalyzeButtonInactive");
}

export const expectAnalyzeButtonDisabled = () => 
{
  const button = getElementByRole('button', /analyze resume/i);

  expectElementWithClasses(button, "AnalyzeButtonInactive", "AnalyzeButtonActive");
}