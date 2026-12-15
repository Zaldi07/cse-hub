<?php

namespace App\Notifications;

use App\Enums\CurationStatus;
use App\Models\Work;
use Illuminate\Bus\Queueable;
use Illuminate\Notifications\Notification;

class ThesisCuratedNotification extends Notification
{
    use Queueable;

    public function __construct(
        public Work $work,
        public string $curatorName,
    ) {}

    /**
     * @return list<string>
     */
    public function via(object $notifiable): array
    {
        return ['database'];
    }

    /**
     * @return array<string, mixed>
     */
    public function toArray(object $notifiable): array
    {
        $isApproved = $this->work->status === CurationStatus::Approved;
        $label = $this->work->is_thesis ? 'Media skripsi' : 'Karya';

        return [
            'work_id' => $this->work->id,
            'work_slug' => $this->work->slug,
            'status' => $this->work->status->value,
            'title' => $isApproved
                ? "{$label} disetujui dosen pembimbing"
                : "{$label} perlu revisi",
            'message' => $isApproved
                ? "\"{$this->work->title}\" telah disetujui oleh {$this->curatorName} dan kini tampil di katalog publik."
                : "\"{$this->work->title}\" memerlukan revisi dari {$this->curatorName}.",
            'note' => $this->work->curation_note,
            'url' => route('works.show', $this->work->slug, false),
        ];
    }
}
