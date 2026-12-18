const mongoose = require("mongoose")
const {MongoMemoryReplSet} = require("mongodb-memory-server")

let mongoReplSet

function useTestDataBase() {
    beforeAll(async () =>{
        mongoReplSet = await MongoMemoryReplSet.create({
            replSet:{
                count:1,
                storageEngine: "wiredTiger"

            }
        }, 120000)

        mongoose.connect(mongoReplSet.getUri())
    })

    afterEach(async () => {
        const collections = await mongoose.connection.collections
        await Promise.all(
            Object.values(collections).map((collection) =>
                collection.deleteMany({})
            ) 
        )
    })

    afterAll(async ( )=> {
        await mongoose.disconnect()
        if (mongoReplSet){
            await mongoReplSet.stop()
        }
    })
}

module.exports = {useTestDataBase}