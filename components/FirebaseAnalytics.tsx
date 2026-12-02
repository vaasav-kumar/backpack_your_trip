"use client";

import { useEffect } from "react";
import { getApps, initializeApp, type FirebaseApp } from "firebase/app";
import { getAnalytics, isSupported } from "firebase/analytics";

function readConfig() {
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN;
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
  const messagingSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID;
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID;
  const measurementId = process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID;

  if (
    !apiKey ||
    !authDomain ||
    !projectId ||
    !storageBucket ||
    !messagingSenderId ||
    !appId ||
    !measurementId
  ) {
    return null;
  }

  return {
    apiKey,
    authDomain,
    projectId,
    storageBucket,
    messagingSenderId,
    appId,
    measurementId,
  };
}

function getFirebaseApp(
  config: NonNullable<ReturnType<typeof readConfig>>,
): FirebaseApp {
  return getApps().length ? getApps()[0]! : initializeApp(config);
}

export function FirebaseAnalytics() {
  useEffect(() => {
    const config = readConfig();
    if (!config) return;

    let cancelled = false;

    void isSupported().then((supported) => {
      if (cancelled || !supported) return;
      getAnalytics(getFirebaseApp(config));
    });

    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
