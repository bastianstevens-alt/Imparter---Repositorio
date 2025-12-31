export const USERS = [
    {
        id: 1,
        name: "Carlos Founder",
        email: "founder@impartner.com",
        role: "fundador",
        avatar: "https://ui-avatars.com/api/?name=Carlos+Founder&background=D9232D&color=fff"
    },
    {
        id: 2,
        name: "Ana Gerente",
        email: "ana@cliente.com",
        role: "gerente",
        clientId: "client_001",
        avatar: "https://ui-avatars.com/api/?name=Ana+Gerente&background=random"
    },
    {
        id: 3,
        name: "Luis Admin",
        email: "luis@cliente.com",
        role: "admin",
        clientId: "client_001",
        avatar: "https://ui-avatars.com/api/?name=Luis+Admin&background=random"
    },
    {
        id: 4,
        name: "Pepe Técnico",
        email: "pepe@cliente.com",
        role: "tecnico",
        clientId: "client_001",
        avatar: "https://ui-avatars.com/api/?name=Pepe+Tecnico&background=random"
    }
];

export const CLIENTS = [
    {
        id: "client_001",
        name: "Minera Ejemplo S.A.",
        modules: ["dashboard", "tickets", "ot", "reliability"]
    }
];
