import * as Event from './event.js';

describe("Event system matchesFilter (indirectly via getEventPromise/dispatchEvent)", function() {
    afterEach(() => {
        Event.removeAllEventListeners();
    });

    test("Resolves when details contain a circular reference and values match", async () => {
        // Create an object with a circular reference
        const circularObj1 = { a: 1 };
        circularObj1.self = circularObj1;

        const circularObj2 = circularObj1; // Strict equality match

        // Set up the listener using getEventPromise
        // We use a short timeout because it should resolve immediately once dispatched
        const promise = Event.getEventPromise('test-event-circular-match', { myDetail: circularObj1 }, 100);

        // Dispatch the event
        Event.dispatchEvent('test-event-circular-match', { myDetail: circularObj2 });

        // It should resolve without throwing a timeout error
        await expect(promise).resolves.toBeDefined();
    });

    test("Ignores event when details contain a circular reference and values do not match", async () => {
        // Create objects with circular references
        const circularObj1 = { a: 1 };
        circularObj1.self = circularObj1;

        const circularObj2 = { a: 2 };
        circularObj2.self = circularObj2;

        // Set up the listener
        const promise = Event.getEventPromise('test-event-circular-mismatch', { myDetail: circularObj1 }, 100);

        // Dispatch the event with a DIFFERENT object that will fall back to basic equality and fail
        Event.dispatchEvent('test-event-circular-mismatch', { myDetail: circularObj2 });

        // Since it doesn't match, it should time out
        await expect(promise).rejects.toThrow(/Timeout: Event 'test-event-circular-mismatch' timed out/);
    });
});
