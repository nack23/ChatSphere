const chatdb = require("../model/chat-schema");


// AUTO DELETE OLD MESSAGES

setInterval(async () => {

    try {

        // 48 hr OLD TIME

        let time = new Date(

            Date.now() - 24 * 60 * 60* 1000

        );

        // DELETE OLD MSG

        await chatdb.deleteMany({

            createdAt: {
                $lt: time
            }

        });

        console.log(
            "Old Messages Deleted"
        );

    } catch (error) {

        console.log(error);

    }

}, 60000);



let socketConnection = (io) => {

    io.on("connection", (socket) => {

        console.log("User Connected");


        // SEND MESSAGE

        socket.on("send-message", async (data) => {

            try {

                // SAVE MESSAGE

                await chatdb.create({

                    username:data.username,

                    message:data.message

                });

                // REALTIME SEND

                io.emit(
                    "receive-message",
                    data
                );

            } catch (error) {

                console.log(error);

            }

        });


        // DISCONNECT

        socket.on("disconnect", () => {

            console.log(
                "User Disconnected"
            );

        });

    });

}

module.exports = socketConnection;