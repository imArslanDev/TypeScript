// Type ka sath

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website?: string;
};

type UserKeys = keyof User; // "id" | "name" | "username" | "email" | "phone" | "website"

const user: User = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  phone: "1-770-736-8031 x56442",
  website: "hildegard.org",
};

// Type-safe getter function using keyof
function getUserField<K extends keyof User>(obj: User, key: K): User[K] {
  return obj[key];
}

console.log(getUserField(user, "name")); // string
console.log(getUserField(user, "id")); // number
console.log(getUserField(user, "website")); // string | undefined

// Safe loop over keys
(Object.keys(user) as UserKeys[]).forEach((key) => {
  console.log(`${key}:`, user[key]);
});

// Interface ka sath
interface Product {
  id: string;
  title: string;
  price: number;
  inStock: boolean;
}

type ProductKey = keyof Product; // "id" | "title" | "price" | "inStock"

const product: Product = {
  id: "PRD-101",
  title: "Mechanical Keyboard",
  price: 14500,
  inStock: true,
};

function updateProductField<K extends keyof Product>(
  item: Product,
  field: K,
  value: Product[K],
): Product {
  return {
    ...item,
    [field]: value,
  };
}

const updatedProduct = updateProductField(product, "price", 15000);
console.log(updatedProduct);

// Type or interface ki bagair
// Koi type ya interface define nahi kiya gaya
const appConfig = {
  apiUrl: "https://api.example.com",
  timeoutMs: 5000,
  retryCount: 3,
} as const;

// 1. Sirf typeof: object ka type nikaalna
type AppConfig = typeof appConfig;

// 2. keyof typeof: object ki keys ka union type nikaalna
type ConfigKey = keyof typeof appConfig; // "apiUrl" | "timeoutMs" | "retryCount"

function readConfig<K extends ConfigKey>(key: K): AppConfig[K] {
  return appConfig[key];
}

console.log(readConfig("apiUrl")); // "https://api.example.com"
console.log(readConfig("timeoutMs")); // 5000

// 3. Function par typeof ka istemal
function createGreeting(name: string, isFormal: boolean) {
  return isFormal ? `Respected ${name}` : `Hey ${name}`;
}

type GreetingFn = typeof createGreeting;

const sayHello: GreetingFn = (name, isFormal) => {
  return createGreeting(name, isFormal);
};

console.log(sayHello("Arslan", false));