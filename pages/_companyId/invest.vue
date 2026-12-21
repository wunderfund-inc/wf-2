<template>
  <main>
    <div style="min-height: 60vh">
      <b-overlay :show="submittingCheckoutForm" variant="light">
        <template #overlay>
          <div class="text-center">
            <b-spinner large variant="dark" />
            <p class="pt-3 text-dark">
              Please hold as we create your agreement to sign...
            </p>
          </div>
        </template>
        <h1 class="text-center py-md-5">
          Invest in: {{ company.company_name_short }}
        </h1>
        <InvestmentForm
          :company-name="company.company_name_short"
          :user="user"
          :offering="offering"
        />
      </b-overlay>
    </div>
    <SectionCancellation company-name="Test Company" />
  </main>
</template>

<script>
import { doc, getDoc } from "firebase/firestore/lite";
import InvestmentForm from "@/components/InvestmentForm";
import SectionCancellation from "@/components/Campaign/SectionCancellation";
import { isProfileFormValid, profileFormState } from "@/helpers/form";
import { db } from "@/plugins/firebase";

export default {
  components: {
    InvestmentForm,
    SectionCancellation,
  },
  middleware: ["authenticated"],
  async asyncData({ redirect, route, $api, store, error }) {
    try {
      const companyId = route.params.companyId;
      const campaign = await $api.get(`/api/content/campaigns/${companyId}`);
      const company = campaign.data;

      // The API returns only offerings open right now. An empty list means nothing is being offered.
      if (campaign.offerings.length === 0) {
        return redirect(`/${companyId}`);
      }

      const [openOffering] = campaign.offerings;
      const offeringMetadata = company.company_offerings
        .map((ref) => ref.offering_data)
        .find((meta) => meta.id === openOffering.id) ?? { id: openOffering.id };
      const offering = {
        ...offeringMetadata,
        ...openOffering.data,
      };

      const userId = store.state.auth.userId;
      const docRef = doc(db, `users/${userId}`);
      const snapshot = await getDoc(docRef);
      const userData = snapshot.data();

      const user = {
        annualIncome: userData.accreditation_ai,
        netWorth: userData.accreditation_nw,
        isEntity: userData.is_entity,
        firstName: userData.first_name,
        lastName: userData.last_name,
        entityName: userData.entity_name,
        entityType: userData.entity_type,
        ein: userData.entity_ein,
        dob: userData.dob,
        phone: userData.phone,
        street1: userData.address_street_1,
        street2: userData.address_street_2,
        city: userData.address_city,
        state: userData.address_state,
        country: userData.address_country,
        postal: userData.address_postal,
        avatar: userData.avatar,
        accountId: userData.transact_api_account_id,
      };

      if (
        !isProfileFormValid(
          profileFormState(user, user.isEntity),
          user.isEntity
        )
      ) {
        return redirect(`/${companyId}/verify`);
      }

      return { user, company, offering };
    } catch (e) {
      error({ statusCode: 404, message: "Page not found" });
    }
  },
  computed: {
    submittingCheckoutForm() {
      return this.$store.state.agreement.submitting;
    },
  },
};
</script>
