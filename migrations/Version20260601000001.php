<?php

declare(strict_types=1);

namespace DoctrineMigrations;

use Doctrine\DBAL\Schema\Schema;
use Doctrine\Migrations\AbstractMigration;

final class Version20260601000001 extends AbstractMigration
{
    public function getDescription(): string
    {
        return 'Create books table for Library Book Manager.';
    }

    public function up(Schema $schema): void
    {
        $this->addSql('CREATE TABLE books (
            id INT AUTO_INCREMENT NOT NULL,
            title VARCHAR(200) NOT NULL,
            author VARCHAR(150) NOT NULL,
            isbn VARCHAR(20) NOT NULL,
            genre VARCHAR(60) NOT NULL,
            available_copies INT NOT NULL,
            published_year INT NOT NULL,
            UNIQUE INDEX uniq_book_isbn (isbn),
            PRIMARY KEY(id)
        ) DEFAULT CHARACTER SET utf8mb4 COLLATE `utf8mb4_unicode_ci` ENGINE = InnoDB');
    }

    public function down(Schema $schema): void
    {
        $this->addSql('DROP TABLE books');
    }
}
