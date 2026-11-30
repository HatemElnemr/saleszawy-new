import type { MouseEvent, ReactNode } from "react";
import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import type { LayoutNavItem } from "@/types/layout";
import {
  FALLBACK_HEADER_ACTIONS,
  resolveHeaderActions,
} from "@/features/landing/hooks/useLayoutConfig";
import { HeaderActions } from "../HeaderActions.client";

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    className,
    target,
    rel,
    onClick,
  }: {
    href: string;
    children: ReactNode;
    className?: string;
    target?: string;
    rel?: string;
    onClick?: () => void;
  }) => (
    <a
      href={href}
      className={className}
      target={target}
      rel={rel}
      onClick={(event: MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        onClick?.();
      }}
    >
      {children}
    </a>
  ),
}));

const actions: LayoutNavItem[] = [
  {
    id: 101,
    label: "إنشاء حساب",
    url: "/register",
    kind: "button",
    variant: "primary",
    new_tab: false,
    children: [],
  },
  {
    id: 102,
    label: "تسجيل الدخول",
    url: "/login",
    kind: "button",
    variant: "ghost",
    new_tab: false,
    children: [],
  },
];

describe("resolveHeaderActions", () => {
  it("uses backend actions when they are usable", () => {
    expect(resolveHeaderActions(actions)).toEqual(actions);
  });

  it("falls back to static actions with the same shape", () => {
    expect(resolveHeaderActions(undefined)).toEqual(FALLBACK_HEADER_ACTIONS);
    expect(resolveHeaderActions([{ ...actions[0], url: null }])).toEqual(
      FALLBACK_HEADER_ACTIONS,
    );
    FALLBACK_HEADER_ACTIONS.forEach((action) => {
      expect(action.kind).toBe("button");
      expect(["primary", "ghost"]).toContain(action.variant);
    });
  });
});

describe("HeaderActions", () => {
  it("renders two links from the layout actions with the right variants", () => {
    render(<HeaderActions actions={actions} />);

    const register = screen.getByRole("link", { name: "إنشاء حساب" });
    const login = screen.getByRole("link", { name: "تسجيل الدخول" });

    expect(register).toHaveAttribute("href", "/register");
    expect(login).toHaveAttribute("href", "/login");
    expect(register.closest("a")?.className).toContain("bg-gradient-brand");
    expect(login.closest("a")?.className).toContain("glass");
  });

  it("opens external actions in a new tab and supports stacked layout", async () => {
    const user = userEvent.setup();
    const onNavigate = vi.fn();
    const externalActions: LayoutNavItem[] = [
      { ...actions[0], url: "https://app.example.com/register", new_tab: true },
      actions[1],
    ];

    render(
      <HeaderActions
        actions={externalActions}
        stacked
        onNavigate={onNavigate}
      />,
    );

    const external = screen.getByRole("link", { name: "إنشاء حساب" });
    expect(external).toHaveAttribute("target", "_blank");
    expect(external).toHaveAttribute("rel", "noopener noreferrer");
    expect(external.parentElement?.className).toContain("flex-col");

    await user.click(screen.getByRole("link", { name: "تسجيل الدخول" }));
    expect(onNavigate).toHaveBeenCalledTimes(1);
  });

  it("renders nothing when the API returns no usable actions", () => {
    const { container } = render(
      <HeaderActions actions={[{ ...actions[0], url: null }]} />,
    );
    expect(container).toBeEmptyDOMElement();
  });
});
