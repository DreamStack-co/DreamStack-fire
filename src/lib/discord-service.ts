
/**
 * @fileOverview Discord Protocol Service for DreamStack.
 * Handles webhook transmissions and neural signal broadcasting.
 */

export async function sendDiscordNotification(webhookUrl: string, content: string, title: string = "DreamStack Venture Update") {
  if (!webhookUrl || !webhookUrl.startsWith('https://discord.com/api/webhooks/')) {
    console.warn("Invalid or missing Discord Webhook URL.");
    return;
  }
  
  const payload = {
    username: "DreamStack Neural Engine",
    avatar_url: "https://picsum.photos/seed/dreamstack/200/200",
    embeds: [{
      title: title,
      description: content,
      color: 5452258, // Elite Violet #5336E2 in decimal
      footer: {
        text: "DreamStack Command Center • Node #0295",
        icon_url: "https://picsum.photos/seed/rocket/32/32"
      },
      timestamp: new Date().toISOString(),
      thumbnail: {
        url: "https://picsum.photos/seed/ai/100/100"
      }
    }]
  };

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`Discord API responded with status ${response.status}`);
    }
  } catch (error) {
    console.error("Failed to broadcast signal to Discord:", error);
    throw error;
  }
}
