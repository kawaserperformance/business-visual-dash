
import React from "react";
import { MarketingChannel } from "@/types/business-info";
import { Button } from "@/components/ui/button";
import { Plus, Trash, Edit } from "lucide-react";

interface MarketingChannelsListProps {
  channels: MarketingChannel[];
  remainingBudget: number;
  onAddChannel: () => void;
  onEditChannel: (channel: MarketingChannel) => void;
  onDeleteChannel: (id: string) => void;
}

export const MarketingChannelsList: React.FC<MarketingChannelsListProps> = ({
  channels,
  remainingBudget,
  onAddChannel,
  onEditChannel,
  onDeleteChannel
}) => {
  return (
    <>
      <div className="flex flex-row items-center justify-between">
        <div>
          <h3 className="text-lg font-medium">قنوات التسويق</h3>
          <p className="text-sm text-muted-foreground">
            الميزانية المتبقية: <span className={remainingBudget < 0 ? "text-destructive font-bold" : ""}>{remainingBudget.toFixed(2)}</span> ريال
          </p>
        </div>
        <Button onClick={onAddChannel}>
          <Plus className="ml-2 h-4 w-4" />
          إضافة قناة
        </Button>
      </div>
      
      {channels.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          لم يتم إضافة أي قنوات تسويقية بعد.
          <br />
          اضغط على زر "إضافة قناة" لإضافة قناة تسويقية جديدة.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="text-right py-3 px-4 border-b">اسم القناة</th>
                <th className="text-right py-3 px-4 border-b">الميزانية (ريال)</th>
                <th className="text-right py-3 px-4 border-b">الوصف</th>
                <th className="text-center py-3 px-4 border-b">الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {channels.map((channel) => (
                <tr key={channel.id} className="hover:bg-muted/50">
                  <td className="py-3 px-4 border-b">{channel.name}</td>
                  <td className="py-3 px-4 border-b">{channel.budget}</td>
                  <td className="py-3 px-4 border-b">{channel.description}</td>
                  <td className="py-3 px-4 border-b text-center">
                    <div className="flex justify-center gap-2">
                      <Button variant="ghost" size="sm" onClick={() => onEditChannel(channel)}>
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => onDeleteChannel(channel.id)}>
                        <Trash className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
};
