import { PRIMARY_COMMANDS } from "./terminal.ts";

export type PrimaryCommand = (typeof PRIMARY_COMMANDS)[number];

// Converts a shareable URL hash into the portfolio section it should open.
export function commandFromHash(hash: string): PrimaryCommand {
  const command = hash.replace(/^#/, "").trim().toLowerCase();

  return PRIMARY_COMMANDS.includes(command as PrimaryCommand)
    ? command as PrimaryCommand
    : "about";
}

// Builds the shareable URL hash for a portfolio section.
export function hashForCommand(command: PrimaryCommand) {
  return `#${command}`;
}
