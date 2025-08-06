"use client"

import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface DeleteChatModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  chatTitle: string
  onDelete: () => void
}

export function DeleteChatModal({ 
  open, 
  onOpenChange, 
  chatTitle, 
  onDelete 
}: DeleteChatModalProps) {
  const handleDelete = () => {
    onDelete()
    onOpenChange(false)
  }

  const handleCancel = () => {
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Chat&apos;i Sil</DialogTitle>
          <DialogDescription>
            <span className="font-semibold text-foreground">&quot;{chatTitle}&quot;</span> adlı chat&apos;i silmek istediğinizden emin misiniz? 
            Bu işlem geri alınamaz.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={handleCancel}>
            İptal
          </Button>
          <Button 
            type="button" 
            variant="destructive" 
            onClick={handleDelete}
          >
            Sil
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
} 