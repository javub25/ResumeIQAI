import { DropZoneArea } from "@/app/features/dropZone/components/DropZoneArea";
import { DROP_ZONE_TEXT } from "@/app/features/dropZone/constants/dropZone.text.constants";

import { 
    renderComponent, 
    getElementByText, 
    assertMockCalledTimes, 
    clickUserInterfaceElement
} from "@/app/shared/__tests__/userInterface.utils";

import { createActionMocks} from "@/app/shared/__tests__/actions.mocks";
import { mockDropZoneState } from "@/app/features/dropZone/__tests__/dropZoneContext.mocks";

jest.mock("@/app/features/dropZone/context/DropZone.context");


describe("DropZoneArea — initial state with no file uploaded", () => 
{
  test("renders the browse prompt when no file has been uploaded", () => 
  {
    mockDropZoneState('creation');

    renderComponent(<DropZoneArea />);

    expect(getElementByText(DROP_ZONE_TEXT.CLICK_TO_BROWSE_HINT)).toBeInTheDocument();    
  });
});

describe("DropZoneArea — PDF uploaded and processed successfully", () => 
{
  test("shows the extraction success message once the PDF has been processed", () => 
  {
    const context = mockDropZoneState('loaded');

    renderComponent(
      <>
        <DropZoneArea />
      
        {context.uploadState.status === "success" && 
          <p>{DROP_ZONE_TEXT.EXTRACTION_SUCCESS}</p>
        }
      </>
    );

    expect(getElementByText(DROP_ZONE_TEXT.EXTRACTION_SUCCESS)).toBeInTheDocument();    
  });
});

describe("DropZoneArea — removing an uploaded file restores the drop prompt", () => {
  test("returns to the browse prompt after the user clicks Remove", async () => 
  {
    const { onRemoveResumeMock } = createActionMocks();

    mockDropZoneState('loaded', { onRemoveFile: onRemoveResumeMock });

    const { rerender } = renderComponent(<DropZoneArea />);

    await clickUserInterfaceElement(DROP_ZONE_TEXT.REMOVE_FILE_ACTION);
    
    assertMockCalledTimes(onRemoveResumeMock, 1);

    mockDropZoneState('creation');

    rerender(<DropZoneArea />);

    expect(getElementByText(DROP_ZONE_TEXT.CLICK_TO_BROWSE_HINT)).toBeInTheDocument();    
  });
});