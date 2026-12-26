/**
 * When the periodic statistics report is due. Every report wakes the gateway and its database, and an
 * idle server used to send one every five minutes. A report is due only when a counter changed since
 * the last one the gateway accepted.
 */
export const HEARTBEAT_MS = 60 * 60 * 1000

export class StatsReport {
  private last = JSON.stringify([0, 0, 0, 0])
  /** The value to pass to accepted() once the gateway took the report, or null when nothing changed. */
  due(counters: { passports: number; sessions: number; active: number; toolCalls: number }): string | null {
    const now = JSON.stringify([counters.passports, counters.sessions, counters.active, counters.toolCalls])
    return now === this.last ? null : now
  }
  accepted(value: string): void { this.last = value }
}
