import { createPrivateField } from "@/lib/private"

const [active, setActive] = createPrivateField<EventDispatcher, boolean>(true)
const [events, setEvents] = createPrivateField<
	EventDispatcher,
	EventListen[]
>([])

type EventListen = (params: { [name: string]: any }) => void

export class EventDispatcher {
	constructor(public name: string, public sender: any) {
		setActive(this, true)
		setEvents(this, [])
	}

	listen(callback: EventListen) {
		setEvents(this, (events: EventListen[]) => {
			events.push(callback)
            return events
		})
	}

	dispatch(params: { [name: string]: any } = {}) {
		if (active(this)) {
			events(this).forEach((callback: EventListen) => {
				callback(params)
			})
		}
	}

	activate() {
		setActive(this, true)
	}

	deactivate() {
		setActive(this, false)
	}
}
