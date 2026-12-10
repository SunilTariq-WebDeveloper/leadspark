"""LeadSpark SQL Schema Initialization

Revision ID: 001_initial_schema
Revises: 
Create Date: 2026-11-20 00:00:00.000000

"""
from alembic import op
import sqlalchemy as sa

revision = '001_initial_schema'
down_revision = None
branch_labels = None
depends_on = None

def upgrade() -> None:
    # 1. users
    op.execute("""
        CREATE TABLE IF NOT EXISTS `users` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `full_name` VARCHAR(150) NOT NULL,
            `email` VARCHAR(255) NOT NULL UNIQUE,
            `password_hash` VARCHAR(255) NOT NULL,
            `role` VARCHAR(20) NOT NULL DEFAULT 'user',
            `is_verified` BOOLEAN NOT NULL DEFAULT FALSE,
            `is_active` BOOLEAN NOT NULL DEFAULT TRUE,
            `profile_image` VARCHAR(500) NULL,
            `notification_preferences` JSON NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX `idx_users_email` (`email`),
            INDEX `idx_users_role` (`role`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 2. otp_verifications
    op.execute("""
        CREATE TABLE IF NOT EXISTS `otp_verifications` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `user_email` VARCHAR(255) NOT NULL,
            `otp_code` VARCHAR(10) NOT NULL,
            `purpose` VARCHAR(50) NOT NULL,
            `attempts` INT NOT NULL DEFAULT 0,
            `max_attempts` INT NOT NULL DEFAULT 5,
            `expires_at` TIMESTAMP NOT NULL,
            `is_used` BOOLEAN NOT NULL DEFAULT FALSE,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX `idx_otp_email_purpose` (`user_email`, `purpose`, `is_used`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 3. searches
    op.execute("""
        CREATE TABLE IF NOT EXISTS `searches` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `user_id` INT NOT NULL,
            `keyword` VARCHAR(150) NOT NULL,
            `country` VARCHAR(100) NOT NULL,
            `city` VARCHAR(100) NOT NULL,
            `category` VARCHAR(100) NULL,
            `results_count` INT NOT NULL DEFAULT 0,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            INDEX `idx_searches_user_id` (`user_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 4. search_results
    op.execute("""
        CREATE TABLE IF NOT EXISTS `search_results` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `search_id` INT NOT NULL,
            `user_id` INT NOT NULL,
            `place_id` VARCHAR(255) NOT NULL,
            `name` VARCHAR(255) NOT NULL,
            `category` VARCHAR(150) NULL,
            `address` TEXT NULL,
            `city` VARCHAR(100) NOT NULL,
            `country` VARCHAR(100) NOT NULL,
            `phone` VARCHAR(50) NULL,
            `website` VARCHAR(500) NULL,
            `website_status` VARCHAR(50) NOT NULL DEFAULT 'no_website_listed',
            `rating` FLOAT NULL DEFAULT 0.0,
            `review_count` INT NOT NULL DEFAULT 0,
            `latitude` DECIMAL(10, 7) NULL,
            `longitude` DECIMAL(10, 7) NULL,
            `google_maps_url` TEXT NULL,
            `lead_score` INT NOT NULL DEFAULT 50,
            `raw_data` JSON NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (`search_id`) REFERENCES `searches`(`id`) ON DELETE CASCADE,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            INDEX `idx_sr_search_id` (`search_id`),
            INDEX `idx_sr_user_id` (`user_id`),
            INDEX `idx_sr_place_id` (`place_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 5. leads
    op.execute("""
        CREATE TABLE IF NOT EXISTS `leads` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `user_id` INT NOT NULL,
            `place_id` VARCHAR(255) NOT NULL,
            `name` VARCHAR(255) NOT NULL,
            `category` VARCHAR(150) NULL DEFAULT 'Business',
            `address` TEXT NULL,
            `city` VARCHAR(100) NOT NULL,
            `country` VARCHAR(100) NOT NULL,
            `phone` VARCHAR(50) NULL,
            `email` VARCHAR(255) NULL,
            `website` VARCHAR(500) NULL,
            `website_status` VARCHAR(50) NOT NULL DEFAULT 'website_unverified',
            `is_verified_http` BOOLEAN NOT NULL DEFAULT FALSE,
            `verification_timestamp` TIMESTAMP NULL,
            `rating` FLOAT NULL DEFAULT 0.0,
            `review_count` INT NOT NULL DEFAULT 0,
            `latitude` DECIMAL(10, 7) NULL,
            `longitude` DECIMAL(10, 7) NULL,
            `google_maps_url` TEXT NULL,
            `lead_score` INT NOT NULL DEFAULT 50,
            `status` VARCHAR(50) NOT NULL DEFAULT 'New',
            `is_favorite` BOOLEAN NOT NULL DEFAULT FALSE,
            `follow_up_date` DATE NULL,
            `notes` TEXT NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            UNIQUE KEY `unique_user_place` (`user_id`, `place_id`),
            INDEX `idx_leads_user_id` (`user_id`),
            INDEX `idx_leads_website_status` (`website_status`),
            INDEX `idx_leads_status` (`status`),
            INDEX `idx_leads_city` (`city`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 6. conversations
    op.execute("""
        CREATE TABLE IF NOT EXISTS `conversations` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `user_id` INT NOT NULL,
            `title` VARCHAR(255) NOT NULL DEFAULT 'New Conversation',
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            INDEX `idx_conv_user_id` (`user_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 7. chat_messages
    op.execute("""
        CREATE TABLE IF NOT EXISTS `chat_messages` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `conversation_id` INT NOT NULL,
            `user_id` INT NOT NULL,
            `role` VARCHAR(20) NOT NULL,
            `content` TEXT NOT NULL,
            `grounded_data` JSON NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (`conversation_id`) REFERENCES `conversations`(`id`) ON DELETE CASCADE,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            INDEX `idx_cm_conv_id` (`conversation_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 8. support_tickets
    op.execute("""
        CREATE TABLE IF NOT EXISTS `support_tickets` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `ticket_code` VARCHAR(20) NOT NULL UNIQUE,
            `user_id` INT NOT NULL,
            `subject` VARCHAR(255) NOT NULL,
            `category` VARCHAR(100) NOT NULL DEFAULT 'General',
            `priority` VARCHAR(20) NOT NULL DEFAULT 'Medium',
            `status` VARCHAR(20) NOT NULL DEFAULT 'Open',
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            `updated_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            INDEX `idx_st_user_id` (`user_id`),
            INDEX `idx_st_status` (`status`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 9. support_messages
    op.execute("""
        CREATE TABLE IF NOT EXISTS `support_messages` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `ticket_id` INT NOT NULL,
            `sender_id` INT NOT NULL,
            `sender_role` VARCHAR(20) NOT NULL DEFAULT 'user',
            `message` TEXT NOT NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (`ticket_id`) REFERENCES `support_tickets`(`id`) ON DELETE CASCADE,
            FOREIGN KEY (`sender_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            INDEX `idx_sm_ticket_id` (`ticket_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 10. lead_tags & assignments
    op.execute("""
        CREATE TABLE IF NOT EXISTS `lead_tags` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `user_id` INT NOT NULL,
            `tag_name` VARCHAR(50) NOT NULL,
            `color` VARCHAR(20) NOT NULL DEFAULT '#2563EB',
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            UNIQUE KEY `unique_user_tag` (`user_id`, `tag_name`),
            INDEX `idx_lt_user_id` (`user_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)
    op.execute("""
        CREATE TABLE IF NOT EXISTS `lead_tag_assignments` (
            `lead_id` INT NOT NULL,
            `tag_id` INT NOT NULL,
            PRIMARY KEY (`lead_id`, `tag_id`),
            FOREIGN KEY (`lead_id`) REFERENCES `leads`(`id`) ON DELETE CASCADE,
            FOREIGN KEY (`tag_id`) REFERENCES `lead_tags`(`id`) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 11. outreach_history
    op.execute("""
        CREATE TABLE IF NOT EXISTS `outreach_history` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `lead_id` INT NOT NULL,
            `user_id` INT NOT NULL,
            `channel` VARCHAR(30) NOT NULL,
            `subject` VARCHAR(255) NULL,
            `message` TEXT NOT NULL,
            `status` VARCHAR(30) NOT NULL DEFAULT 'draft',
            `sent_at` TIMESTAMP NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (`lead_id`) REFERENCES `leads`(`id`) ON DELETE CASCADE,
            FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE,
            INDEX `idx_oh_user_lead` (`user_id`, `lead_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

    # 12. activity_logs
    op.execute("""
        CREATE TABLE IF NOT EXISTS `activity_logs` (
            `id` INT AUTO_INCREMENT PRIMARY KEY,
            `user_id` INT NULL,
            `action` VARCHAR(100) NOT NULL,
            `details` TEXT NULL,
            `ip_address` VARCHAR(50) NULL,
            `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX `idx_act_user_id` (`user_id`)
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
    """)

def downgrade() -> None:
    op.execute("DROP TABLE IF EXISTS `activity_logs`;")
    op.execute("DROP TABLE IF EXISTS `outreach_history`;")
    op.execute("DROP TABLE IF EXISTS `lead_tag_assignments`;")
    op.execute("DROP TABLE IF EXISTS `lead_tags`;")
    op.execute("DROP TABLE IF EXISTS `support_messages`;")
    op.execute("DROP TABLE IF EXISTS `support_tickets`;")
    op.execute("DROP TABLE IF EXISTS `chat_messages`;")
    op.execute("DROP TABLE IF EXISTS `conversations`;")
    op.execute("DROP TABLE IF EXISTS `leads`;")
    op.execute("DROP TABLE IF EXISTS `search_results`;")
    op.execute("DROP TABLE IF EXISTS `searches`;")
    op.execute("DROP TABLE IF EXISTS `otp_verifications`;")
    op.execute("DROP TABLE IF EXISTS `users`;")
