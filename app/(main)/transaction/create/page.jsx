import { defaultCategories } from "@/data/categories";
import React from "react";
import AddTransactionForm from "../_components/transactionForm";
import { getUserAccounts } from "@/actions/dashboard";
import { getTransaction } from "@/actions/transaction";

const AddTransactionPage = async ({searchParams}) => {
  const accounts = await getUserAccounts();
  const params = await searchParams
  const editId = params?.editId
  
  let initialData = null;
  if (editId) {
    const transaction = await getTransaction(editId);
    initialData = transaction;
  }

  return (
    <div className="max-w-3xl mx-auto px-5">
      <div className="flex justify-center md:justify-normal mb-8">
        <h1 className="text-5xl gradient-title ">{editId? "Edit" : "Add"} Transaction</h1>
      </div>
      <AddTransactionForm 
        accounts={accounts}
        categories={defaultCategories}
        editMode={!!editId} // if editId is there then !! becomes true else false;
        initialData={initialData}
      />
    </div>
  );
};

export default AddTransactionPage;
