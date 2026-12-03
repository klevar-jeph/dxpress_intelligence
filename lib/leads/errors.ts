export class ProviderConfigurationError extends Error {
  constructor(provider: string) {
    super(`${provider} is not configured`);
    this.name = "ProviderConfigurationError";
  }
}
