interface Adress {
  city: string;
}

interface User {
  name: string;
  address?: Adress;
}

const user: User = {
  name: "Alice",
  address: {
    city: "Kyiv",
  },
};

console.log(user.address?.city);
