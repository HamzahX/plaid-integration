import React from "react";

import Endpoint from "../Endpoint";
import ProductTypesContainer from "./ProductTypesContainer";
import {
  transformItemData,
  transformAccountsData,
  itemCategories,
  accountsCategories,
} from "../../dataUtilities";

interface Props {
  itemId?: string;
}

const Items = ({ itemId }: Props) => (
  <>
    <ProductTypesContainer productType="Item Management">
      <Endpoint itemId={itemId}
        endpoint="item"
        categories={itemCategories}
        schema="/item/get/"
        description="Retrieve information about an Item, like the institution,
        billed products, available products, and webhook
        information."
        transformData={transformItemData}
      />
      <Endpoint itemId={itemId}
        endpoint="accounts"
        schema="/accounts/get"
        categories={accountsCategories}
        description="Retrieve high-level information about all accounts associated with an item."
        transformData={transformAccountsData}
      />
    </ProductTypesContainer>
  </>
);

Items.displayName = "Items";

export default Items;
