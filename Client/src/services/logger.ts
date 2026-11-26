import log from "loglevel";

const configuredLevel = import.meta.env.DEV ? "debug" : "warn";
log.setLevel(configuredLevel);

export const logger = log;
