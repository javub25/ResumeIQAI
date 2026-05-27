import {render, screen } from "@testing-library/react";
import { ReactElement } from "react";
import userEvent from "@testing-library/user-event";

export const getElementByRole = (role: string, namePattern: RegExp | string) => 
{
    return screen.getByRole(role, { name: namePattern});
}

export const getElementByText = (name: string) => 
{
    return screen.getByText(name);
}

const selectUserInterfaceElement = (name: string | RegExp, role?: string) => 
{
    if(role) 
    {
        return getElementByRole(role, name);
    }
    return getElementByText(String(name));
}

export const clickUserInterfaceElement = async (name: string | RegExp, role?: string) => 
{
  const element = selectUserInterfaceElement(name, role);
  
  await userEvent.click(element);
};

export const renderComponent = (component: ReactElement) => 
{
    return render(component);
}

export const assertMockCalledTimes = (mock: jest.Mock, times: number) => 
{
    expect(mock).toHaveBeenCalledTimes(times);
}

export const expectElementWithClasses = (element: HTMLElement, activeClass: string, inactiveClass: string) => 
{
  expect(element).toHaveClass(activeClass);
  expect(element).not.toHaveClass(inactiveClass);
}