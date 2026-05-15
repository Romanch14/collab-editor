import {
  useEffect,
  useState,
} from "react";

export function useUsername() {

  const [
    username,
    setUsername,
  ] = useState<
    string | null
  >(null);

  useEffect(() => {

    const savedUsername =
      sessionStorage.getItem(
        "username"
      );

    if (savedUsername) {

      setUsername(
        savedUsername
      );

      return;
    }

    const askUsername = () => {

      const name =
        prompt(
          "Enter your name"
        );

      if (
        !name ||
        !name.trim()
      ) {

        askUsername();
        return;
      }

      const cleanName =
        name
          .trim()
          .slice(0, 20);

      sessionStorage.setItem(
        "username",
        cleanName
      );

      setUsername(
        cleanName
      );
    };

    askUsername();

  }, []);

  return username;
}