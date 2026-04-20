"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type DialogContextValue = {
    open: boolean;
    setOpen: (open: boolean) => void;
};

const DialogContext = React.createContext<DialogContextValue | null>(null);

function useDialogContext() {
    const context = React.useContext(DialogContext);
    if (!context) {
        throw new Error("Dialog components must be used within DialogRoot");
    }
    return context;
}

function DialogRoot({
    open,
    onOpenChange,
    children,
}: {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    children: React.ReactNode;
}) {
    return (
        <DialogContext.Provider value={{ open, setOpen: onOpenChange }}>
            {children}
        </DialogContext.Provider>
    );
}

function DialogTrigger({
    children,
    asChild,
}: {
    children: React.ReactNode;
    asChild?: boolean;
}) {
    const { setOpen } = useDialogContext();

    if (asChild && React.isValidElement(children)) {
        const child = children as React.ReactElement<{
            onClick?: (event: React.MouseEvent) => void;
        }>;

        return React.cloneElement(child, {
            onClick: (event: React.MouseEvent) => {
                child.props.onClick?.(event);
                setOpen(true);
            },
        });
    }

    return <button onClick={() => setOpen(true)}>{children}</button>;
}

function DialogPortal({ children }: { children: React.ReactNode }) {
    const { open } = useDialogContext();

    if (!open) {
        return null;
    }

    return <>{children}</>;
}

function DialogOverlay({ className, ...props }: React.ComponentProps<"div">) {
    const { setOpen } = useDialogContext();

    return (
        <div
            className={cn(
                "fixed inset-0 z-50 bg-black/70 backdrop-blur-sm transition-opacity",
                className,
            )}
            onClick={() => setOpen(false)}
            {...props}
        />
    );
}

function DialogContent({
    className,
    children,
    ...props
}: React.ComponentProps<"div">) {
    const { setOpen } = useDialogContext();

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            role="presentation"
            onKeyDown={(event) => {
                if (event.key === "Escape") {
                    setOpen(false);
                }
            }}
        >
            <DialogOverlay />
            <div
                className={cn(
                    "relative z-50 w-full max-w-lg rounded-2xl border border-border bg-card p-6 text-card-foreground shadow-2xl",
                    className,
                )}
                onClick={(event) => event.stopPropagation()}
                {...props}
            >
                {children}
            </div>
        </div>
    );
}

function DialogHeader({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            className={cn("space-y-2 text-center sm:text-left", className)}
            {...props}
        />
    );
}

function DialogTitle({ className, ...props }: React.ComponentProps<"h2">) {
    return (
        <h2
            className={cn(
                "text-xl font-semibold leading-none tracking-tight",
                className,
            )}
            {...props}
        />
    );
}

function DialogDescription({ className, ...props }: React.ComponentProps<"p">) {
    return (
        <p
            className={cn("text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

function DialogClose({
    className,
    children,
    ...props
}: React.ComponentProps<"button">) {
    const { setOpen } = useDialogContext();

    return (
        <button
            type="button"
            className={cn(
                "absolute right-4 top-4 inline-flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
                className,
            )}
            onClick={() => setOpen(false)}
            {...props}
        >
            {children || "×"}
        </button>
    );
}

export {
    DialogRoot as Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogOverlay,
    DialogPortal,
    DialogTitle,
    DialogTrigger
};

