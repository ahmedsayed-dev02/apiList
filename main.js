const axios = require("axios");

async function syncAdmins() {
  const apiKey = "efefc7da822b3bfc7e90271a3a15f2a7c9766dba";
  const baseUrl =
    "https://momeninst.daftra.com/v2/api/entity/le_custom_data_client";

  try {
    const response = await axios.get(`${baseUrl}/list`, {
      headers: { apikey: apiKey },
    });

    const items = response.data.data;

    for (let item of items) {
      // التعديل هنا: بنقول لو فاضي OR لو هو شايل الإيميل بتاع إسلام OR لو شايل إيميل مريم
      const isEmailInsteadOfName =
        item.follow_up_admin_ === "islam.ragheb@izam.co" ||
        item.follow_up_admin_ === "mariam.ahmed@izam.co";

      if (
        !item.follow_up_admin_ ||
        item.follow_up_admin_.trim() === "" ||
        isEmailInsteadOfName
      ) {
        let adminName = item.crm_admin;

        if (item.crm_admin === "islam.ragheb@izam.co") {
          adminName = "Islam Ragheb";
        } else if (item.crm_admin === "mariam.ahmed@izam.co") {
          adminName = "Mariam Ahmed";
        }

        // لو الاسم الجديد هو هو اللي موجود فعلياً (عشان ميعملش Update ملوش لازمة)
        if (item.follow_up_admin_ === adminName) continue;

        console.log(
          `Updating ID: ${item.id} - Correcting name to: ${adminName}`,
        );

        const updateData = {
          // ... (نفس الـ Object بتاعك اللي شغال تمام)
          id: item.id,
          crm_admin: item.crm_admin,
          follow_up_admin_: adminName,
          creation_date: item.creation_date,
          reference_id: item.reference_id,
          sub_status: item.sub_status || "",
          qualified_lead_outcome_: item.qualified_lead_outcome_ || "",
          preferred_contact_method_: item.preferred_contact_method_ || "Non",
          need_follow_up: item.need_follow_up || "Yes (Call)",
        };

        await axios.put(`${baseUrl}/${item.id}`, updateData, {
          headers: { apikey: apiKey },
        });

        console.log(`Successfully updated ID: ${item.id} to ${adminName}`);
      }
    }
    console.log("All done!");
  } catch (error) {
    console.error(
      "Error details:",
      error.response ? error.response.data : error.message,
    );
  }
}

syncAdmins();
