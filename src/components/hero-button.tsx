"use client";

import { Button } from "@heroui/react";
import { useRouter } from "next/navigation";
import { Icon } from "./icon";
import styles from "./landing-hero.module.css";

export function HeroButton() {
  const router = useRouter();

  return (
    <Button className={styles.action} onPress={() => router.push("/roles")}>
      Browse roles <Icon name="right" />
    </Button>
  );
}
