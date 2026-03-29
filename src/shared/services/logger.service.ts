type LogPayload = Record<string, unknown> | undefined;

function write(level: 'INFO' | 'WARN' | 'ERROR', message: string, payload?: LogPayload) {
  const prefix = `[${level}] ${message}`;

  if (payload) {
    console.log(prefix, payload);
    return;
  }

  console.log(prefix);
}

export const logger = {
  info(message: string, payload?: LogPayload) {
    write('INFO', message, payload);
  },
  warn(message: string, payload?: LogPayload) {
    write('WARN', message, payload);
  },
  error(message: string, payload?: LogPayload) {
    write('ERROR', message, payload);
  },
};
