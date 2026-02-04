import * as React from "react"
import { cn } from "@/lib/utils"

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn("w-full rounded-md border p-2")} {...props} />
}
