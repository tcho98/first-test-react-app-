import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import About from "./About";

describe("About - print text", () => {
  test("About renders correctly", () => {
    render(<About />);
    expect(screen.getByText("I'm the about page!")).toBeInTheDocument();
  });
});

describe("About - Switch state", () => {
  test("Switch state works correctly", async () => {
    render(<About />);

    expect(screen.getByText("It's on!")).toBeInTheDocument();
    userEvent.click(screen.getByText("Switch state"));
    expect(screen.getByText("It's rolling!")).toBeInTheDocument();
    userEvent.click(screen.getByText("Switch state"));
    expect(screen.getByText("It's on!")).toBeInTheDocument();
  });
});

describe("About - Input", () => {
  test("Input works correctly", async () => {
    render(<About />);

    userEvent.type(screen.getByTestId("testInput"), "Testing the test");
    userEvent.click(screen.getByText("Print input"));

    expect(screen.getByText("Testing the test")).toBeInTheDocument();

    userEvent.click(screen.getByText("Print input"));
    expect(screen.queryByText("Testing the test")).not.toBeInTheDocument();
  });
});
