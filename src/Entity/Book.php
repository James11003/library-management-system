<?php

namespace App\Entity;

use App\Repository\BookRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;
use Symfony\Component\Validator\Constraints as Assert;

#[ORM\Entity(repositoryClass: BookRepository::class)]
#[ORM\Table(name: 'books')]
#[ORM\UniqueConstraint(name: 'uniq_book_isbn', columns: ['isbn'])]
class Book
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 200)]
    #[Assert\NotBlank(message: 'Title is required.')]
    #[Assert\Length(max: 200)]
    private ?string $title = null;

    #[ORM\Column(length: 150)]
    #[Assert\NotBlank(message: 'Author is required.')]
    #[Assert\Length(max: 150)]
    private ?string $author = null;

    #[ORM\Column(length: 20, unique: true)]
    #[Assert\NotBlank(message: 'ISBN is required.')]
    #[Assert\Length(min: 10, max: 20)]
    #[Assert\Type(type: 'integer', message: 'ISBN must be a number.')]
    private ?string $isbn = null;

    #[ORM\Column(length: 60)]
    #[Assert\NotBlank(message: 'Genre is required.')]
    private ?string $genre = null;

    #[ORM\Column(type: Types::INTEGER)]
    #[Assert\NotNull]
    #[Assert\GreaterThanOrEqual(value: 0, message: 'Available copies cannot be negative.')]
    private ?int $availableCopies = 0;

    #[ORM\Column(type: Types::INTEGER)]
    #[Assert\NotNull(message: 'Published year is required.')]
    #[Assert\Range(
        notInRangeMessage: 'Published year must be between {{ min }} and {{ max }}.',
        min: 1450,
        max: 2100,
    )]
    private ?int $publishedYear = null;

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getTitle(): ?string
    {
        return $this->title;
    }

    public function setTitle(string $title): static
    {
        $this->title = $title;
        return $this;
    }

    public function getAuthor(): ?string
    {
        return $this->author;
    }

    public function setAuthor(string $author): static
    {
        $this->author = $author;
        return $this;
    }

    public function getIsbn(): ?string
    {
        return $this->isbn;
    }

    public function setIsbn(string $isbn): static
    {
        $this->isbn = $isbn;
        return $this;
    }

    public function getGenre(): ?string
    {
        return $this->genre;
    }

    public function setGenre(string $genre): static
    {
        $this->genre = $genre;
        return $this;
    }

    public function getAvailableCopies(): ?int
    {
        return $this->availableCopies;
    }

    public function setAvailableCopies(int $availableCopies): static
    {
        $this->availableCopies = $availableCopies;
        return $this;
    }

    public function getPublishedYear(): ?int
    {
        return $this->publishedYear;
    }

    public function setPublishedYear(int $publishedYear): static
    {
        $this->publishedYear = $publishedYear;
        return $this;
    }
}
