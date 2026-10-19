import React, { useEffect, useState } from "react";
import { usePlaidLink } from "react-plaid-link";
import Button from "plaid-threads/Button";

interface Props {
  itemId: string;
  // Highlight the button when the item needs re-authentication
  needsReconnect: boolean;
  onReconnected: () => void;
}

// Opens Plaid Link in update mode for an existing item. Update mode reuses
// the item's access_token, so there is no public_token to exchange.
const ReconnectButton = ({ itemId, needsReconnect, onReconnected }: Props) => {
  const [linkToken, setLinkToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const { open, ready } = usePlaidLink({
    token: linkToken,
    onSuccess: () => {
      setLinkToken(null);
      onReconnected();
    },
    onExit: (error) => {
      setLinkToken(null);
      if (error) {
        console.error("Plaid Link update mode exited with error:", error);
      }
    },
  });

  // Open Link as soon as the update-mode token has loaded
  useEffect(() => {
    if (linkToken && ready) {
      open();
    }
  }, [linkToken, ready, open]);

  const handleClick = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/items/${itemId}/update_link_token`, {
        method: "POST",
      });
      const data = await response.json();
      if (!response.ok || !data.link_token) {
        console.error("Failed to create update-mode link token:", data);
        alert("Failed to start reconnect. Check the console for details.");
        return;
      }
      setLinkToken(data.link_token);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      small
      secondary={!needsReconnect}
      onClick={handleClick}
      disabled={isLoading || linkToken !== null}
    >
      {isLoading ? "Starting..." : "Reconnect"}
    </Button>
  );
};

ReconnectButton.displayName = "ReconnectButton";

export default ReconnectButton;
