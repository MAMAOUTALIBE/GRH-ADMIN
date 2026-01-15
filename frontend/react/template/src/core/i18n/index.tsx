import { createContext, useCallback, useContext } from "react";
import type { ReactNode } from "react";

const translations = {
  fr: {
    common: {
      home: "Accueil",
      employees: "Employés",
      filters: {
        filter: "Filtrer",
        status: "Statut",
        clear: "Tout effacer",
      },
      select: "Sélectionner",
      reset: "Réinitialiser",
      close: "Fermer",
      actions: {
        edit: "Modifier",
        delete: "Supprimer",
        save: "Enregistrer",
        cancel: "Annuler",
      },
    },
    employees: {
      title: "Liste des employés",
      newEmployee: "Nouvel employé",
      overview: "Vue d'ensemble",
      grid: "Affichage en grille",
      addSection: {
        basic: "Informations de base",
        employment: "Détails de l'emploi",
        organization: "Affectation organisationnelle",
        salary: "Détails salariaux",
      },
      form: {
        image: "Image",
        firstName: "Prénom",
        lastName: "Nom",
        email: "Courriel",
        matricule: "Matricule",
        sexe: "Sexe",
        dateNaissance: "Date de naissance",
        dateEmbauche: "Date d'embauche",
        statut: "Statut",
        countryOfEmployment: "Pays d'emploi",
        jobTitle: "Intitulé du poste",
        employmentType: "Type d'emploi",
        site: "Site",
        direction: "Direction",
        service: "Service",
        fonction: "Fonction",
        typeContrat: "Type de contrat",
        uploadPhoto: "Téléverser une photo",
        changePhoto: "Modifier l'image",
        uploadPhotoHint: "Format JPG/PNG, max 5MB.",
        teams: "Équipes",
        lineManager: "Responsable hiérarchique",
        officeName: "Bureau",
        currency: "Devise",
        amount: "Montant",
        frequency: "Fréquence",
        saveButton: "Ajouter l'employé",
        updateButton: "Sauvegarder les modifications",
        inviteCheckbox: "Envoyer un e-mail d'invitation pour qu’il puisse se connecter immédiatement",
        selectSite: "Choisir un site",
        selectDirection: "Choisir une direction",
        selectService: "Choisir un service",
        selectFonction: "Choisir une fonction",
        selectTypeContrat: "Choisir un type de contrat",
      },
      toolbar: {
        tabs: {
          list: "Employés",
          team: "Équipe",
          offices: "Bureaux",
        },
        sortLabel: "Trier par",
        sortOptions: {
          newest: "Plus récents",
          oldest: "Plus anciens",
          descending: "Décroissant",
          lastMonth: "Dernier mois",
          last7Days: "7 derniers jours",
        },
      },
      filter: {
        title: "Filtrer",
        clearAll: "Tout effacer",
        name: "Nom",
        status: "Statut",
        team: "Équipe",
        reset: "Réinitialiser",
        close: "Fermer",
        apply: "Appliquer",
      },
      table: {
        name: "Nom",
        lineManager: "Responsable hiérarchique",
        office: "Bureau",
        position: "Poste",
        team: "Équipe",
        status: "Statut",
        totalMembers: "Total des membres",
        members: "Membres",
        jobTitle: "Intitulé du poste",
        employmentType: "Type d’emploi",
        salary: "Salaire",
        action: "Action",
      },
      modal: {
        deleteTitle: "Confirmation de suppression",
        deleteBody: "Souhaitez-vous vraiment supprimer cet employé ?",
        cancel: "Annuler",
        confirm: "Confirmer",
      },
      detail: {
        section: {
          identity: "Identité",
          organization: "Organisation",
          rh: "Données RH",
          salary: "Rémunération",
        },
      },
    },
    messages: {
      employeeCreated: "Employé ajouté avec succès.",
      employeeUpdated: "Employé mis à jour avec succès.",
      missingEmployeeId: "ID de l’employé manquant.",
      employeeLoadError: "Impossible de charger cet employé.",
    },
    employeeTeam: {
      filterLabel: "Équipe",
      membersLabel: "Membres",
      totalMembersLabel: "Total des membres",
      statusLabel: "Statut",
    },
  },
};

type Locale = keyof typeof translations;

const DEFAULT_LOCALE: Locale = "fr";

const getNestedValue = (obj: any, path: string): string | undefined => {
  return path.split(".").reduce((acc, segment) => {
    if (!acc || typeof acc !== "object") {
      return undefined;
    }
    return acc[segment];
  }, obj);
};

type I18nContextShape = {
  locale: Locale;
  t: (path: string, fallback?: string) => string;
};

const I18nContext = createContext<I18nContextShape>({
  locale: DEFAULT_LOCALE,
  t: (path: string, fallback?: string) => fallback ?? path,
});

export const I18nProvider = ({ children, locale = DEFAULT_LOCALE }: { children: ReactNode; locale?: Locale }) => {
  const translate = useCallback(
    (path: string, fallback?: string) => {
      const value = getNestedValue(translations[locale], path);
      if (typeof value === "string") {
        return value;
      }
      return fallback ?? path;
    },
    [locale]
  );

  return <I18nContext.Provider value={{ locale, t: translate }}>{children}</I18nContext.Provider>;
};

export const useTranslation = () => useContext(I18nContext);
