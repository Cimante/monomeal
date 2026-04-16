type Events = Record<string, unknown>;
type Listener<Data = any> = (data: Data) => void;

export class EventEmitter<EventsData extends Events> {
  private listeners: Map<keyof EventsData, Set<Listener>> = new Map();

  on<Key extends keyof EventsData>(event: Key, callback: Listener<EventsData[Key]>) {
    let eventListenersSet = this.listeners.get(event);

    if (!eventListenersSet) {
      eventListenersSet = new Set();
      this.listeners.set(event, new Set());
    }
    eventListenersSet.add(callback);

    return () => {
      eventListenersSet.delete(callback);
    };
  }

  emit<Key extends keyof EventsData>(event: Key, data: EventsData[Key]) {
    const eventListenersSet = this.listeners.get(event);
    if (eventListenersSet) {
      eventListenersSet.forEach((callback) => callback(data));
    }
  }
}
