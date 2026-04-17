import {
  Account,
  Avatars,
  Client,
  Databases,
  ID,
  Query,
} from "react-native-appwrite";

// ===== Конфигурация из ENV =====
export const config = {
  endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!,
  projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!,
  databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!,
  userCollectionId: process.env.EXPO_PUBLIC_APPWRITE_USER_COLLECTION_ID!,
  platform: process.env.EXPO_PUBLIC_APPWRITE_PLATFORM!,
};

// ===== Проверка наличия всех переменных =====
const missingEnv = Object.entries(config).filter(([_, value]) => !value);
if (missingEnv.length > 0) {
  throw new Error(
    `Missing ENV variables: ${missingEnv.map(([key]) => key).join(", ")}`,
  );
}

// ===== Инициализация Client =====
const client = new Client()
  .setEndpoint(config.endpoint)
  .setProject(config.projectId)
  .setPlatform(config.platform);

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);

// ====================== АУТЕНТИФИКАЦИЯ ======================

// ✅ Регистрация нового пользователя
export const createUser = async (
  email: string,
  password: string,
  name: string,
) => {
  try {
    // 1. Создаем аккаунт в Auth
    const newAccount = await account.create(ID.unique(), email, password, name);
    if (!newAccount) throw new Error("Failed to create account");

    // 2. Генерируем аватар по инициалам
    const avatarUrl = avatars.getInitials(name);

    // 3. Авторизуем пользователя (создаем сессию)
    await signIn(email, password);

    // 4. Создаем документ пользователя в базе данных
    const newUser = await databases.createDocument(
      config.databaseId,
      config.userCollectionId,
      ID.unique(),
      {
        accountId: newAccount.$id,
        email: email,
        name: name,
        avatar: avatarUrl,
      },
    );

    return newUser;
  } catch (error: any) {
    console.error("CreateUser Error:", error.message);
    throw new Error(error.message || "Registration failed");
  }
};

// ✅ Вход в систему
export const signIn = async (email: string, password: string) => {
  try {
    // Проверяем, нет ли уже активной сессии, чтобы не плодить ошибки
    try {
      const session = await account.getSession("current");
      if (session) return session;
    } catch {
      // Сессии нет, идем дальше
    }

    return await account.createEmailPasswordSession(email, password);
  } catch (error: any) {
    console.error("SignIn Error:", error.message);
    throw new Error(error.message || "Login failed");
  }
};

// ✅ Выход
export const signOut = async () => {
  try {
    return await account.deleteSession("current");
  } catch (error: any) {
    console.error("SignOut Error:", error.message);
  }
};

// ✅ Получение текущего пользователя
export const getCurrentUser = async () => {
  try {
    // 1. Проверяем, залогинен ли пользователь (есть ли сессия)
    const currentAccount = await account.get();
    if (!currentAccount) return null;

    // 2. Ищем документ этого пользователя в БД
    const currentUser = await databases.listDocuments(
      config.databaseId,
      config.userCollectionId,
      [Query.equal("accountId", currentAccount.$id)],
    );

    if (!currentUser.documents.length) {
      return null;
    }

    return currentUser.documents[0];
  } catch (error: any) {
    // Если сессии нет (ошибка 401), это нормальная ситуация для гостя
    if (error.code === 401) return null;

    console.error("GetCurrentUser Error:", error.message);
    return null;
  }
};
