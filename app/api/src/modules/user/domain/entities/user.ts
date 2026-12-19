interface UserProps {
    id: string;
    email: string;
    name: string;
}

export class User {
    #props: UserProps;

    constructor(inputs: UserProps) {
        this.#props = inputs;
    }

    get id() {
        return this.#props.id;
    }

    get email() {
        return this.#props.email;
    }

    get name() {
        return this.#props.name;
    }
}
