"use client";

import React from "react";
import {
  ChakraProvider,
  Box,
  VStack,
  HStack,
  Container,
  Text,
} from "@chakra-ui/react";
import {
  DisplaySmall,
  DisplayMedium,
  DisplayLarge,
  HeadlineSmall,
  HeadlineMedium,
  HeadlineLarge,
  TitleSmall,
  TitleMedium,
  TitleLarge,
  BodySmall,
  BodyMedium,
  BodyLarge,
  BodyXLarge,
  LabelMedium,
  LabelLarge,
  ButtonSmall,
  ButtonMedium,
  Overline,
} from "@oef/components";
import { appTheme } from "../app-theme";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t, i18n } = useTranslation();

  const handleLanguageChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    try {
      i18n.changeLanguage(event.target.value);
    } catch (error) {
      console.error('Error changing language:', error);
    }
  };

  return (
    <ChakraProvider value={appTheme}>
      <Container maxW="container.xl">
        <VStack gap={2}>
          {/* Language Switcher */}
          <Box w="100%" display="flex" justifyContent="flex-end" mb={4}>
            <HStack>
              <Text fontSize="sm">Language:</Text>
              <select
                value={i18n.language}
                onChange={handleLanguageChange}
                style={{
                  width: '150px',
                  padding: '8px',
                  borderRadius: '4px',
                  border: '1px solid #ccc',
                  fontSize: '14px'
                }}
              >
                <option value="en">English</option>
                <option value="es">Español</option>
                <option value="pt">Português</option>
              </select>
            </HStack>
          </Box>

          {/* Text Components Section */}
          <Box>
            <HeadlineLarge mb={2}>{t("home.title")}</HeadlineLarge>

            {/* Display Components */}
            <Box m={6} mb={3}>
              <TitleLarge m={6} mb={1}>
                {t("home.sections.display.title")}
              </TitleLarge>
              <VStack gap={0} align="start">
                <DisplaySmall>{t("home.sections.display.small")}</DisplaySmall>
                <DisplayMedium>{t("home.sections.display.medium")}</DisplayMedium>
                <DisplayLarge>{t("home.sections.display.large")}</DisplayLarge>
              </VStack>
            </Box>

            {/* Headline Components */}
            <Box m={6} mb={3}>
              <TitleLarge m={6} mb={1}>
                {t("home.sections.headline.title")}
              </TitleLarge>
              <VStack gap={0} align="start">
                <HeadlineSmall>{t("home.sections.headline.small")}</HeadlineSmall>
                <HeadlineMedium>{t("home.sections.headline.medium")}</HeadlineMedium>
                <HeadlineLarge>{t("home.sections.headline.large")}</HeadlineLarge>
              </VStack>
            </Box>

            {/* Title Components */}
            <Box m={6} mb={3}>
              <TitleLarge m={6} mb={1}>
                {t("home.sections.title.title")}
              </TitleLarge>
              <VStack gap={0} align="start">
                <TitleSmall>{t("home.sections.title.small")}</TitleSmall>
                <TitleMedium>{t("home.sections.title.medium")}</TitleMedium>
                <TitleLarge>{t("home.sections.title.large")}</TitleLarge>
              </VStack>
            </Box>

            {/* Body Components */}
            <Box m={6} mb={3}>
              <TitleLarge m={6} mb={1}>
                {t("home.sections.body.title")}
              </TitleLarge>
              <VStack gap={0} align="start">
                <BodySmall>{t("home.sections.body.small")}</BodySmall>
                <BodyMedium>{t("home.sections.body.medium")}</BodyMedium>
                <BodyLarge>{t("home.sections.body.large")}</BodyLarge>
                <BodyXLarge>{t("home.sections.body.xlarge")}</BodyXLarge>
              </VStack>
            </Box>

            {/* Label Components */}
            <Box m={6} mb={3}>
              <TitleLarge m={6} mb={1}>
                {t("home.sections.label.title")}
              </TitleLarge>
              <VStack gap={0} align="start">
                <LabelMedium>{t("home.sections.label.medium")}</LabelMedium>
                <LabelLarge>{t("home.sections.label.large")}</LabelLarge>
              </VStack>
            </Box>

            {/* Button Components */}
            <Box m={6} mb={3}>
              <TitleLarge m={6} mb={1}>
                {t("home.sections.button.title")}
              </TitleLarge>
              <HStack gap={4}>
                <ButtonSmall>{t("home.sections.button.small")}</ButtonSmall>
                <ButtonMedium>{t("home.sections.button.medium")}</ButtonMedium>
              </HStack>
            </Box>

            {/* Special Components */}
            <Box m={6} mb={3}>
              <TitleLarge m={6} mb={1}>
                {t("home.sections.special.title")}
              </TitleLarge>
              <VStack gap={0} align="start">
                <Overline>{t("home.sections.special.overline")}</Overline>
              </VStack>
            </Box>
          </Box>
        </VStack>
      </Container>
    </ChakraProvider>
  );
}
