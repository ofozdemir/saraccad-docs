---
title: Cloud Projects and Sharing
description: SaraçCAD cloud projects, quick save, local .sarac backups, public read-only links and email-invited view/edit sharing.
image: /images/wizard.png
---

# Cloud Projects and Sharing

SaraçCAD is **local-first**: geometry stays in the browser in millimetres, projects can be saved to the cloud, and a `.sarac` file provides a local backup. A cloud account is used for the project list, visibility, sharing and community projects.

## Saving and the project dialog

| Shortcut | Action |
| --- | --- |
| `Ctrl/⌘ + S` | Cloud-first quick save |
| `Ctrl/⌘ + Shift + S` | Download local `.sarac` file |
| `Ctrl/⌘ + O` | Open a project / choose a `.sarac` file |

1. Press `Ctrl/⌘ + S`. If you are already editing a saved cloud project, it updates immediately; a new project, signed-out session or read-only copy opens the relevant dialog.
2. For a new project, enter the name, description and visibility (**Private** / **Public**) in the **Save to Cloud** dialog.
3. Open **My Cloud Projects** from the cloud icon in the toolbar. It has **My Projects** and **Community Projects** tabs.
4. **My Projects** lists your own projects and **Projects Shared with Me**. Cards offer open, download `.sarac`, change visibility, copy link and delete.
5. **Refresh** reloads the list from the server.

::: tip
Quick save reads current visibility and category from the database, so the shortcut does not overwrite those settings. A project thumbnail is generated before saving.
:::

::: warning
You cannot save directly over a read-only shared project. `Ctrl/⌘ + S` reports an error; use **Make a Copy (Remix)** to adapt it to your own account.
:::

## Visibility and share links

A **Public** project has a direct read-only link in two forms:

| Link form | Example | Behaviour |
| --- | --- | --- |
| Query parameter | `https://www.saraccad.com/?project=<id>` | Opens read-only |
| Short path | `https://www.saraccad.com/p/<id>` | Opens read-only |

1. Click **Copy Share Link** on the project card. The URL is copied to the clipboard and a confirmation appears.
2. For a **Private** project only the owner can copy a link. If you confirm the prompt, the project becomes public and the link is created.
3. Use **Share in Community** / **Make Private** to change visibility at any time.
4. A recipient can view the project; to edit it, follow **Make a Copy (Remix)**.
5. The pending project ID is kept in the session after sign-in, and the copy is saved to the recipient's cloud.

::: tip
Link copying uses the browser Clipboard API, with the legacy `execCommand` path as a fallback when permission is denied.
:::

::: warning
Public links are not password-protected. Keep customer patterns and measurements **Private** and use email invitations instead.
:::

## Sharing by email

Open the **Share Project** dialog from a project card. Email address, permission and existing shares are managed there.

1. Type the address in **Email address to share with** and press `Enter` or click **Add**.
2. Permission options:
   - **View only** (`view`): the project opens read-only.
   - **Can edit** (`edit`): a copy opens with editable access.
3. Registered members are matched immediately; unregistered addresses receive a queued/sent invitation, and the share record is created right away.
4. **Shared with** shows **Registered member** / **Invitation pending** and **Seen** / **New**.
5. Change permission from the row selector or remove access with the trash button. `Esc` closes the dialog.

| Field | Meaning |
| --- | --- |
| `shared_with_email` | Shared email, normalized to lowercase |
| `permission` | `view` or `edit` |
| `is_seen` | Whether the share has been seen |
| `created_at` | Share creation time |

::: tip
Adding the same project/email pair again updates the existing record (upsert); duplicate invitations are not created. Shares and announcements appear in a single notification stream.
:::

## Community, quota and backup

Cloud quotas depend on the plan: **Free 1 private + 10 public**, **Pro ($9/month) 50 private + unlimited public**, **Pro Max ($19/month) unlimited private and public**. When you reach the limit, you can download your work as `.sarac`; see [Subscription Plans and Pricing](/en/cloud/pricing-and-plans).

1. In the **Community Projects** tab, search by project, description, category or maker.
2. Use sort and category filters; cards show a thumbnail, title and owner information.
3. Community projects open **read-only**. Use **Make a Copy (Remix)** to edit a copy.
4. For regular backups, download a `.sarac` with `Ctrl/⌘ + Shift + S`; the file also works for offline transfer.
5. To turn a shared project into your own file, use **Download as local .sarac** on the card.

::: warning
Sharing requires sign-in and a Supabase configuration. If configuration is missing, an error is shown; local `.sarac` backup still works.
:::

## Related pages

- [Keyboard Shortcuts](/en/cloud/shortcuts) — full list of file and sharing shortcuts.
- [Frequently Asked Questions](/en/cloud/faq) — plan, read-only copy and file-format questions.
- [Import and File Compatibility](/en/export/import-formats) — `.sarac` and other file formats.
