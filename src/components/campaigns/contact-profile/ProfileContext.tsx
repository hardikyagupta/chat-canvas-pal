import { createContext, useContext } from "react";
import { PROFILES, type ProfileData } from "./profile.data";

const ProfileContext = createContext<ProfileData>(PROFILES[0]);

export const ProfileProvider = ProfileContext.Provider;

/** The contact whose profile is open. */
export const useProfile = () => useContext(ProfileContext);
