interface User {
    user: string;
    email: string;
    password: string;
}

interface Session {
    userId: string;
    sessionExpiresAt: string;
}

interface Cookie {
    userId: string;
    cookieExpiresAt: string;
}

interface Database {
    name: string;
    insert: () => void;
    values: (data: User | Session | Cookie) => void;
    returning: (id: string) => User | Session | Cookie | null;
}

export const db: Database[] = [
    {
        name: 'users',
        insert: function () {},
        values: function (data: User) {
            this.values.push({
                id: this.values.length + 1,
                name: data.user,
                email: data.email,
                password: data.password,
            });
        },
        returning: function (id: string) {
            return this.values.find((item: any) => item.id === Number(id)) || null;
        },
        values: []
    },
    {
        name: 'sessions',
        insert: function () {},
        values: function (data: Session) {
            this.values.push({
                id: this.values.length + 1,
                userId: data.userId,
                sessionExpiresAt: data.sessionExpiresAt,
            });
        },
        returning: function (id: string) {
            return this.values.find((item: any) => item.id === Number(id)) || null;
        },
        values: []
    },
    {
        name: 'cookies',
        insert: function () {},
        values: function (data: Cookie) {
            this.values.push({
                id: this.values.length + 1,
                userId: data.userId,
                cookieExpiresAt: data.cookieExpiresAt,
            });
        },
        returning: function (id: string) {
            return this.values.find((item: any) => item.id === Number(id)) || null;
        },
        values: []
    }
];

export function insert(value: string) {
    if (value === 'users') return db[0];
    else if (value === 'sessions') return db[1];
    else if (value === 'cookies') return db[2];
    else return db;
}

export function values(data: User | Session | Cookie) {
    if ('user' in data) {
        db[0].values(data); // Add to the users database
    } else if ('userId' in data && 'sessionExpiresAt' in data) {
        db[1].values(data); // Add to the sessions database
    } else if ('userId' in data && 'cookieExpiresAt' in data) {
        db[2].values(data); // Add to the cookies database
    }
}

export function returning(id: string) {
    const user = db[0].returning(id);
    const session = db[1].returning(id);
    const cookie = db[2].returning(id);
    
    if (user) return user;
    if (session) return session;
    if (cookie) return cookie;
    
    return null;
}
