import React, { useEffect, useRef } from "react"
import { cn } from "../../utils/cn"

export function Sheet({ children, open, onOpenChange }) {
  return <SheetContext.Provider value={{ open, onOpenChange }}>{children}</SheetContext.Provider>
}

const SheetContext = React.createContext({
  open: false,
  onOpenChange: () => {},
})

export function SheetTrigger({ children, asChild }) {
  const { onOpenChange } = React.useContext(SheetContext)

  const childrenWithProps = asChild
    ? React.cloneElement(children, {
        onClick: (e) => {
          children.props.onClick?.(e)
          onOpenChange(true)
        },
      })
    : children

  return <>{childrenWithProps}</>
}

export function SheetContent({ children, side = "right", className, ...props }) {
  const { open, onOpenChange } = React.useContext(SheetContext)
  const ref = useRef(null)

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        onOpenChange(false)
      }
    }

    if (open) {
      document.addEventListener("mousedown", handleOutsideClick)
      document.body.style.overflow = "hidden"
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick)
      document.body.style.overflow = ""
    }
  }, [open, onOpenChange])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div
        ref={ref}
        className={cn(
          "fixed z-50 gap-4 bg-background p-6 shadow-lg transition ease-in-out h-full w-3/4 sm:max-w-sm border",
          side === "right" ? "inset-y-0 right-0 border-l" : "inset-y-0 left-0 border-r",
          className,
        )}
        {...props}
      >
        <div className="flex flex-col h-full">
          <div className="flex justify-end">
            <button
              onClick={() => onOpenChange(false)}
              className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none"
            >
              <span className="sr-only">Close</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
          <div className="flex-1 overflow-auto">{children}</div>
        </div>
      </div>
    </div>
  )
}

