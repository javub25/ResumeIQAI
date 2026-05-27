type WithReactChildren = {
  children: React.ReactNode;
};

type WithEventType<T> = {
  e: T;
}

type WithBadge = {
  type?: "neutral" | "success" | "warning" | "danger" | "info";
};

type WithOnClickEvent = {
  onClick: () => void;
};

type WithLoading = {
  loading: boolean;
};

type ErrorType = {
  message: string;
}

type BadgeProps = WithReactChildren & WithBadge;

export type {
    WithBadge,
    WithOnClickEvent,
    WithLoading,
    ErrorType,
    BadgeProps,
    WithEventType,
    WithReactChildren
}
