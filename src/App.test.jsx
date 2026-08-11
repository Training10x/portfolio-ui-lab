import { render, screen } from "@testing-library/react"
import { describe, expect, it } from "vitest"

import App from "./App"

describe("portfolio starter", () => {
  it("renders every task area", () => {
    render(<App />)
    expect(screen.getByRole("heading", { name: /thoughtful interfaces/i })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /skills i use/i })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /recent projects/i })).toBeInTheDocument()
    expect(screen.getByRole("heading", { name: /let’s build/i })).toBeInTheDocument()
  })
})
