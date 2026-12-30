<template>
  <main style="min-height: 70vh">
    <div class="container py-5">
      <p>
        Thank you for committing to invest in {{ companyName }}! We're
        processing your commitment and will email you a document to sign for
        your investment.
      </p>
      <p>
        You can track the status of your investment in your account under the
        <NuxtLink to="/account/investments">Investments</NuxtLink> menu.
      </p>
    </div>
  </main>
</template>

<script>
export default {
  async asyncData({ route, $api, store, error }) {
    try {
      const { company_name_short: companyName } = (
        await $api.get(`/api/content/campaigns/${route.params.companyId}`)
      ).data;
      return { companyName };
    } catch (e) {
      error({ statusCode: 404, message: "Page not found" });
    }
  },
};
</script>
