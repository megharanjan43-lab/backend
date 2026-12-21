// export async function registerUser(req, res,next) {
//     try{
//         throw new Error("Registration failed"); // Simulating an error for demonstration purposes
//         // Registration logic here
//     } catch (error) {
//         error.status = 400; // You can set a custom status code if needed
//         next(error);
//     }
// }
export async function registerUser(req, res, next) {
    res.status(201).json({
        message: "User registered successfully"
    })
}