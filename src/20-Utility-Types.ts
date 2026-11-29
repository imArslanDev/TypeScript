interface Geo {
  lat: string;
  lng: string;
}

interface Address {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
  geo: Geo;
}

interface Company {
  name: string;
  catchPhrase: string;
  bs: string;
}

interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  address: Address;
  phone: string;
  website?: string;
  company: Company;
}

const baseUser: User = {
  id: 1,
  name: "Leanne Graham",
  username: "Bret",
  email: "Sincere@april.biz",
  address: {
    street: "Kulas Light",
    suite: "Apt. 556",
    city: "Gwenborough",
    zipcode: "92998-3874",
    geo: {
      lat: "-37.3159",
      lng: "81.1496",
    },
  },
  phone: "1-770-736-8031 x56442",
  website: "hildegard.org",
  company: {
    name: "Romaguera-Crona",
    catchPhrase: "Multi-layered client-server neural-net",
    bs: "harness real-time e-markets",
  },
};

// 1. Partial<T>: Update/patch payload ke liye saari top-level fields optional
type UserPatchPayload = Partial<User>;

function updateUserProfile(current: User, patch: UserPatchPayload): User {
  return {
    ...current,
    ...patch,
  };
}

const updatedUser = updateUserProfile(baseUser, {
  name: "Arslan",
  website: "imarslansaas.com",
});

// 2. Required<T>: website? ko bhi zaroori banana
type CompleteProfileUser = Required<User>;

const completeProfile: CompleteProfileUser = {
  ...baseUser,
  website: baseUser.website ?? "https://example.com",
};

// 3. Readonly<T>: Top-level properties modify nahi ho sakti
type FrozenUser = Readonly<User>;

const frozenUser: FrozenUser = { ...baseUser };
// frozenUser.name = "Changed"; // Error: Cannot assign to 'name' because it is a read-only property.

// 4. Pick<T, K>: Sirf zaroori fields select karna
type UserListItem = Pick<User, "id" | "name" | "email">;

const listItem: UserListItem = {
  id: updatedUser.id,
  name: updatedUser.name,
  email: updatedUser.email,
};

// 5. Omit<T, K>: Naya user create karte waqt id omit karna (backend id banata hai)
type CreateUserInput = Omit<User, "id">;

const newUserPayload: CreateUserInput = {
  name: "Muhammad Arslan",
  username: "arslan_dev",
  email: "arslan@example.com",
  address: baseUser.address,
  phone: "0300-1234567",
  company: baseUser.company,
};

// 6. Record<K, V>: Role-based permissions map
type PermissionAction = "read" | "write" | "delete";
type RolePermissions = Record<PermissionAction, boolean>;

const editorPermissions: RolePermissions = {
  read: true,
  write: true,
  delete: false,
};

// 7. Exclude<T, U> & Extract<T, U>: Union types filter karna
type AllRoles = "superadmin" | "admin" | "editor" | "guest";
type StaffRoles = Exclude<AllRoles, "guest">; // "superadmin" | "admin" | "editor"
type ElevatedRoles = Extract<AllRoles, "superadmin" | "admin">; // "superadmin" | "admin"

function canAccessDashboard(role: StaffRoles): boolean {
  return role === "superadmin" || role === "admin" || role === "editor";
}

// 8. NonNullable<T>: null / undefined remove karna
type MaybeEmail = string | null | undefined;
type ValidEmail = NonNullable<MaybeEmail>;

function sendWelcomeEmail(email: ValidEmail): string {
  return `Welcome email sent to ${email}`;
}

const rawEmail: MaybeEmail = updatedUser.email;
if (rawEmail) {
  console.log(sendWelcomeEmail(rawEmail));
}

// 9. ReturnType<F> & Parameters<F>: Function se types derive karna
function buildUserSummary(user: User, includeCity: boolean) {
  return {
    id: user.id,
    displayName: `${user.name} (@${user.username})`,
    city: includeCity ? user.address.city : null,
  };
}

type UserSummary = ReturnType<typeof buildUserSummary>;
type BuildSummaryArgs = Parameters<typeof buildUserSummary>;

const args: BuildSummaryArgs = [updatedUser, true];
const summary: UserSummary = buildUserSummary(...args);

// 10. Awaited<T>: Async function ke resolved type ko nikalna
async function fetchUserById(id: number): Promise<User> {
  return { ...baseUser, id };
}

type ResolvedUser = Awaited<ReturnType<typeof fetchUserById>>;

async function runDemo() {
  const fetched: ResolvedUser = await fetchUserById(5);
  console.log({
    updatedName: updatedUser.name,
    hasCompleteWebsite: Boolean(completeProfile.website),
    listItem,
    newUserPayloadName: newUserPayload.name,
    editorPermissions,
    canAccessDashboard: canAccessDashboard("editor"),
    summary,
    fetchedUserId: fetched.id,
  });
}

runDemo();