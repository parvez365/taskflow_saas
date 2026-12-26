import { db } from "./db";
import { userTable } from "./db/schema/users";

const main = async () => {
    const [create] = await db
        .insert(userTable)
        .values({ name: "sara", age: 21, email: "sara@example.com" })
        .returning()
    console.log("Create:", create)

    await db.$client.end()
}

main()