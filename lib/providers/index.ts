import { MockProvider } from "@/lib/providers/mock-provider";
import type { ModelProvider } from "@/lib/types";

export function getModelProvider(): ModelProvider {
  const provider = process.env.DEFAULT_MODEL_PROVIDER;

  if (!provider || provider === "mock") {
    return new MockProvider();
  }

  return new MockProvider();
}
