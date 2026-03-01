import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect } from "react";
import React, { createContext, useContext, useState } from "react";

type ChildProfile = {
  name: string;
  dateOfBirth: string;
  gender: string;
  weight: string;
  height: string;
  muac: string;
  location: string;
  income: string;
};

type AppContextType = {
  profile: ChildProfile | null;
  setProfile: (data: ChildProfile) => void;
  isLoading: boolean;
  language: string;
  setLanguage: (lang: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [profile, setProfile] = useState<ChildProfile | null>(null);
  const [language, setLanguage] = useState("en");
  const [isLoading, setIsLoading] = useState(true);

  // Load saved profile when app starts
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const savedProfile = await AsyncStorage.getItem("childProfile");
        if (savedProfile) {
          setProfile(JSON.parse(savedProfile));
        }
      } catch (error) {
        console.error("Failed to load profile:", error);
      } finally {
        setIsLoading(false);
      }
    };
    loadProfile();
  }, []);

  // Save profile when it changes
  useEffect(() => {
    const saveProfile = async () => {
      if (profile) {
        try {
          await AsyncStorage.setItem("childProfile", JSON.stringify(profile));
        } catch (error) {
          console.error("Failed to save profile:", error);
        }
      }
    };
    saveProfile();
  }, [profile]);

  return (
    <AppContext.Provider value={{ profile, setProfile, isLoading }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};