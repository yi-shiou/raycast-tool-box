import { Action, ActionPanel, Form, getPreferenceValues, open, showToast, Toast } from "@raycast/api";
import { generateQRCode, QRCodeView, getFormattedTimestamp } from "./utils";
import { useEffect, useState } from "react";
import { showFailureToast } from "@raycast/utils";
import { Detail } from "@raycast/api";

import { Detail } from "@raycast/api";
import { useState, useEffect } from "react";

export default function Command() {

  const { prefix } = getPreferenceValues();

  // 確保 Hook 在 function body 內，且沒有被包在 if 或 try-catch 裡
  const [data, setData] = useState<string>("初始data");
  const [qrData, setQrData] = useState<string>("初始狀態");

  useEffect(() => {

    // 定義一個內部 async 函式並立即執行
    async function runAsync() {
      try {
        let data = `${prefix}${getFormattedTimestamp()}`;
        setData(data);
        let qrData;
        qrData = await generateQRCode({ URL: `${data}`, format: "png", preview: true });
        if (!qrData) {
          throw new Error("Failed to generate QR code");
        }
        setQrData(qrData);
      } catch (error) {
        await showFailureToast({
          title: "Error",
          message: error instanceof Error ? error.message : "Failed to generate QR code",
        });
      }
    }
    runAsync();
  }, []);

  return <Detail markdown={`![qrcode](${qrData}?raycast-height=${300})\n\n${data}`} />;
}
