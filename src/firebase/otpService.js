import { db } from './config';
import {
    collection,
    addDoc,
    query,
    where,
    getDocs,
    serverTimestamp,
    deleteDoc,
    doc
} from 'firebase/firestore';

export const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};

export const sendOTP = async (phoneNumber) => {
    const otp = generateOTP();
    const expiresAt = Date.now() + 2 * 60 * 1000; // 2 minutes from now

    try {
        // Clean up old OTPs for this phone number
        const q = query(collection(db, "otps"), where("phoneNumber", "==", phoneNumber));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach(async (document) => {
            await deleteDoc(doc(db, "otps", document.id));
        });

        // Store new OTP
        await addDoc(collection(db, "otps"), {
            phoneNumber,
            otp,
            expiresAt,
            createdAt: serverTimestamp()
        });

        console.log(`%c[OTP Service] OTP for ${phoneNumber}: ${otp}`, "color: #4CAF50; font-weight: bold; font-size: 1.2rem;");
        console.log(`%cExpires at: ${new Date(expiresAt).toLocaleTimeString()}`, "color: #FF5722;");

        return { success: true, message: "OTP sent successfully" };
    } catch (error) {
        console.error("Error sending OTP:", error);
        return { success: false, message: error.message };
    }
};

export const verifyOTP = async (phoneNumber, otp) => {
    try {
        const q = query(
            collection(db, "otps"),
            where("phoneNumber", "==", phoneNumber),
            where("otp", "==", otp)
        );

        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return { success: false, message: "Invalid OTP" };
        }

        const otpData = querySnapshot.docs[0].data();
        const now = Date.now();

        if (now > otpData.expiresAt) {
            // Delete expired OTP
            await deleteDoc(doc(db, "otps", querySnapshot.docs[0].id));
            return { success: false, message: "OTP expired" };
        }

        // OTP is valid! Clean it up
        await deleteDoc(doc(db, "otps", querySnapshot.docs[0].id));

        // Now, find or create the user in the users collection
        const userQuery = query(collection(db, "users"), where("phoneNumber", "==", phoneNumber));
        const userSnapshot = await getDocs(userQuery);

        let user;
        if (userSnapshot.empty) {
            // Create new dummy user if doesn't exist
            const newUser = {
                phoneNumber,
                name: `User ${phoneNumber.slice(-4)}`,
                email: `${phoneNumber}@travelflow.com`,
                createdAt: serverTimestamp()
            };
            const docRef = await addDoc(collection(db, "users"), newUser);
            user = { id: docRef.id, ...newUser };
        } else {
            user = { id: userSnapshot.docs[0].id, ...userSnapshot.docs[0].data() };
        }

        return { success: true, user };
    } catch (error) {
        console.error("Error verifying OTP:", error);
        return { success: false, message: error.message };
    }
};
